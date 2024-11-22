import React from "react";
import { useState, useEffect } from "react";
import { AxiosError } from "axios";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/stores/store.ts";
import {
  SeatingMapStyled,
  Items,
  MapStyled,
  ItemWrapperStyled,
} from "./SeatingMap.ts";
import { authClientInstance } from "@/utils/http-client.ts";

import FloorSelector from "../FloorSelector/FloorSelector.tsx";
import LoadingIcon from "@/assets/common/loading.svg?react";
import SquareTablePointedIcon from "@/assets/restaurant/table-square.svg?react";
import RoundTablePointedIcon from "@/assets/restaurant/table-rounded.svg?react";

import {
  setRestaurantSize,
  setRestaurantFloorCnt,
} from "@/stores/myRestaurantSlice";

interface SeatingMapProps {
  OccupiedList: Array<{
    tableId: number;
    reservationStartTime: string;
    reservationEndTime: string;
    reservationId: number;
  }>;
  on404Error: () => void;
  onReservationDetails: (details: any) => void;
}

interface FloorDataItem {
  itemId: number;
  itemType: string;
  x: number;
  y: number;
  floor: number;
  tableId: number;
}

const SeatingMap: React.FC<SeatingMapProps> = ({
  OccupiedList,
  on404Error,
  onReservationDetails,
}) => {
  const [floorData, setFloorData] = useState<FloorDataItem[]>([]);
  const [originalData, setOriginalData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [floorCnt, setFloorCnt] = useState(1);
  const [currentFloor, setCurrentFloor] = useState(1);
  const [iconWidth, setIconWidth] = useState(100);
  const [iconHeight, setIconHeight] = useState(100);

  const dispatch = useDispatch();
  const restaurantId = Number(window.localStorage.getItem("restaurantId"));
  const reRenderPlz = useSelector(
    (state: RootState) => state.reRenderPlz.reRender
  );

  const restaurantSize = useSelector(
    (state: RootState) => state.restaurant.restaurantSize
  );
  const restaurantFloorCnt = useSelector(
    (state: RootState) => state.restaurant.restaurantFloorCnt
  );

  useEffect(() => {
    if (restaurantId >= 0) {
      fetchFloorData(restaurantId);
    }
  }, [restaurantId]);

  useEffect(() => {
    fetchFloorData(restaurantId);
  }, [reRenderPlz]);

  const fetchFloorData = async (restaurantId: number) => {
    try {
      const response = await authClientInstance.get(
        `/api/public/restaurants/${restaurantId}/structure`
      );
      const data = response.data.data;

      dispatch(setRestaurantSize(data.size));
      dispatch(setRestaurantFloorCnt(data.floorCnt));
      setFloorCnt(data.floorCnt);
      setOriginalData(data);
      mergeFloorData(data, currentFloor);
      setLoading(false);

      const tempValue =
        data.size === "SMALL"
          ? 20
          : data.size === "MEDIUM"
          ? 10
          : data.size === "LARGE"
          ? 6.5
          : 10;
      setIconWidth(tempValue);
      setIconHeight(tempValue);
    } catch (error) {
      const axiosError = error as AxiosError;
      if (axiosError.response?.status === 404) {
        on404Error();
      } else {
        console.error("배치 정보 요청 오류:", error);
      }
      setLoading(false);
    }
  };

  const mergeFloorData = (data: any, floor: number) => {
    const tableData = Array.isArray(data.tableDetailResponseDtos)
      ? data.tableDetailResponseDtos
      : [];
    const elementData = Array.isArray(data.elementDetailResponseDtos)
      ? data.elementDetailResponseDtos
      : [];
    const mergedData = [...tableData, ...elementData].filter(
      (item) => item.floor === floor
    );
    setFloorData(mergedData);
  };

  const handleFloorChange = (selectedFloor: number) => {
    setCurrentFloor(selectedFloor);
    if (originalData) {
      mergeFloorData(originalData, selectedFloor);
    }
  };

  const handleIconClick = (item: FloorDataItem) => {
    const isOccupied = OccupiedList.some(
      (table) => table.tableId === item.tableId
    );
    if (!isOccupied) return;

    const reservationDetails = OccupiedList.find(
      (reserved) => reserved.tableId === item.tableId
    );

    if (reservationDetails) {
      onReservationDetails(reservationDetails);
    }
  };

  const renderIcon = (itemType: string, tableId: number) => {
    const isOccupied = OccupiedList.some(
      (reserved) => reserved.tableId === tableId
    );
    const item = Items.find((item) => item.itemType === itemType);

    if (item) {
      const IconComponent =
        isOccupied && itemType === "square"
          ? SquareTablePointedIcon
          : isOccupied && itemType === "rounded"
          ? RoundTablePointedIcon
          : item.icon;
      return (
        <IconComponent
          style={isOccupied ? { cursor: "pointer" } : { pointerEvents: "none" }}
        />
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div>
        <LoadingIcon />
      </div>
    );
  }

  return (
    <SeatingMapStyled>
      <FloorSelector
        floors={Array.from({ length: floorCnt }, (_, i) => i + 1)}
        currentFloor={currentFloor}
        onFloorChange={handleFloorChange}
      />

      <MapStyled>
        {floorData.map((item) => (
          <ItemWrapperStyled
            key={item.itemId}
            x={item.x}
            y={item.y}
            svgWidth={iconWidth}
            svgHeight={iconHeight}
            onClick={() => handleIconClick(item)}
          >
            {renderIcon(item.itemType, item.tableId)}
          </ItemWrapperStyled>
        ))}
      </MapStyled>
    </SeatingMapStyled>
  );
};

export default SeatingMap;
