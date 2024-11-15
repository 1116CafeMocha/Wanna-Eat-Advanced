import React, { useState, useEffect } from "react";
import {
  MapModalContainer,
  ModalOverlay,
  ButtonWrapper,
  NoticeText,
  CancelButton,
  ConfirmButton,
} from "./MapModal.ts";

interface MapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (lat: number, lng: number, address: string) => void;
}

const MapModal: React.FC<MapModalProps> = ({ isOpen, onClose, onConfirm }) => {
  const [centerLat, setCenterLat] = useState<number>(37.5665);
  const [centerLng, setCenterLng] = useState<number>(126.978);
  const [address, setAddress] = useState<string>("");

  const handleConfirm = () => {
    console.log(centerLat, centerLng, address);
    onConfirm(centerLat, centerLng, address);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;

    const { kakao } = window as any;
    const mapContainer = document.getElementById("map");
    const mapOption = {
      center: new kakao.maps.LatLng(36.354946759143, 127.29980994578),
      level: 4,
    };

    const map = new kakao.maps.Map(mapContainer, mapOption);
    const markerInitialPosition = new kakao.maps.LatLng(
      36.354946759143,
      127.29980994578
    );

    const marker = new kakao.maps.Marker({ position: markerInitialPosition });
    marker.setMap(map);

    const geocoder = new kakao.maps.services.Geocoder();

    kakao.maps.event.addListener(map, "center_changed", function () {
      const latlng = map.getCenter();
      marker.setPosition(latlng);
      setCenterLat(latlng.getLat());
      setCenterLng(latlng.getLng());

      geocoder.coord2Address(
        latlng.getLng(),
        latlng.getLat(),
        (result: any, status: any) => {
          if (status === kakao.maps.services.Status.OK) {
            const address = result[0].address.address_name;
            setAddress(address);
          }
        }
      );
    });
  }, [isOpen, setCenterLat, setCenterLng, setAddress]);

  return (
    isOpen && (
      <ModalOverlay>
        <MapModalContainer className="modal">
          <NoticeText>가게를 아래 마커로 위치해주세요</NoticeText>
          <NoticeText>
            현재 위치한 주소
            <br />
            {address}
          </NoticeText>
          <div id="map" style={{ width: "100%", height: "400px" }}></div>
          <ButtonWrapper>
            <CancelButton onClick={onClose}>취소</CancelButton>
            <ConfirmButton onClick={handleConfirm}>확인</ConfirmButton>
          </ButtonWrapper>
        </MapModalContainer>
      </ModalOverlay>
    )
  );
};

export default MapModal;
