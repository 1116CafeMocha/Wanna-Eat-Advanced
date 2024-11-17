import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useDrop, useDrag } from "react-dnd";
import { authClientInstance } from "@/utils/http-client.ts";
import { v4 as uuid } from "uuid";
import { paletteItems } from "../ItemPalette/ItemPalette.ts";
import {
  GridWrapperStyled,
  ZoomableGridWrapperStyled,
  GridBackgroundStyled,
  GridCellStyled,
  GridItemStyled,
  CancelButtonStyled,
  SaveButtonStyled,
  ButtonWrapperStyled,
  GridCanvasModalStyled,
} from "./GridCanvas.ts";
import {
  open,
  close,
  setModalType,
  setTitle,
  setChildren,
  setHandleButtonClick,
  setIsOneButton,
  setAlertText,
  setCancelText,
  setConfirmText,
} from "@/stores/modalSlice.ts";
import {
  addItem,
  setItemsByFloor,
  updateItem,
  updateItemPosition,
  clearItemsByFloor,
  removeItem,
  Item,
  isCellOccupied,
} from "@/stores/gridSlice.ts";
import { reRenderPlz } from "@/stores/reRenderSlice.ts";
import { RootState } from "@/stores/store";
import store from "@/stores/store.ts";

let restaurantId = window.localStorage.getItem("restaurantId");
const tableIdSet = new Set();

interface GridCanvasProps {
  currentFloor: number;
  gridColumns: number;
  gridRows: number;
  floorCnt: number;
  closeModal: () => void;
}

interface Element {
  floor: number;
  itemId: string;
  itemType: string;
  x: number;
  y: number;
}

interface DragItem {
  type: "PALETTE_ITEM" | "GRID_ITEM";
  itemId: number | string;
  itemType: string;
  label?: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

interface TableRegisterRequestDto {
  itemId: string;
  tableId: number;
  assignedSeats: number;
  x: number;
  y: number;
  itemType: string;
  floor: number;
}

interface ElementRegisterRequestDto {
  itemId: string;
  itemType: string;
  x: number;
  y: number;
  floor: number;
}

interface GridItemProps {
  item: Item;
  gridSize: number;
  onClick: (item: Item) => void;
  currentFloor: number;
  setSelectedItem: React.Dispatch<React.SetStateAction<Item | undefined>>;
}

const GridCanvas = ({
  currentFloor,
  gridColumns,
  gridRows,
  floorCnt,
  closeModal,
}: GridCanvasProps) => {
  const [gridSize, setGridSize] = useState(50);
  const [scale, setScale] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [lastPos, setLastPos] = useState({ x: 0, y: 0 });
  const [selectedTableId, setSelectedTableId] = useState<string>("");
  const [selectedItem, setSelectedItem] = useState<Item | undefined>(undefined);
  const [selectedTableAssignedSeats, setSelectedTableAssignedSeats] = useState<
    number | undefined
  >(undefined);

  useEffect(() => {
    console.log(currentFloor + "층 아이템이야!", itemsByFloor[currentFloor]);
  }, [currentFloor]);

  useEffect(() => {
    console.log("SelectedTableId: ", selectedTableId);
  }, [selectedTableId]);

  const dispatch = useDispatch();

  const itemsByFloor = useSelector(
    (state: RootState) => state.grid.itemsByFloor
  );

  const containerRef = useRef<HTMLDivElement>(null);

  const calculateGridSize = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;

    const maxGridWidth = Math.min(width, 480);
    const maxGridHeight = height;

    const sizeBasedOnWidth = maxGridWidth / gridColumns;
    const sizeBasedOnHeight = maxGridHeight / gridRows;
    const newSize = Math.min(sizeBasedOnWidth, sizeBasedOnHeight);

    setGridSize(newSize);
  };

  useEffect(() => {
    calculateGridSize();
    window.addEventListener("resize", calculateGridSize);
    return () => window.removeEventListener("resize", calculateGridSize);
  }, []);

  useEffect(() => {
    dispatch(clearItemsByFloor(currentFloor));
    dispatch(
      setItemsByFloor({
        floor: currentFloor,
        items: itemsByFloor[currentFloor] || [],
      })
    );
  }, [currentFloor]);

  useEffect(() => {
    restaurantId = window.localStorage.getItem("restaurantId");
    tableIdSet.clear();
    if (
      !itemsByFloor[currentFloor] ||
      itemsByFloor[currentFloor].length === 0
    ) {
      console.log(
        "요청url: " + `/api/public/restaurants/${restaurantId}/structure`
      );
      authClientInstance
        .get(`/api/public/restaurants/${restaurantId}/structure`)
        .then((response) => {
          const {
            tableDetailResponseDtos = [],
            elementDetailResponseDtos = [],
          } = response.data.data;

          console.log("response: ", response);

          tableDetailResponseDtos.forEach((table: Item) => {
            const { floor, itemId, itemType, x, y, tableId, assignedSeats } =
              table;

            tableIdSet.add(tableId);

            console.log(itemId);

            if (
              floor !== undefined &&
              (!itemsByFloor[floor] ||
                !itemsByFloor[floor].some((item) => item.itemId === itemId))
            ) {
              dispatch(
                addItem({
                  floor,
                  item: {
                    itemId,
                    itemType: itemType.toUpperCase(),
                    x,
                    y,
                    tableId,
                    assignedSeats,
                  },
                })
              );
            }
          });

          console.log("tableIdSet: ", tableIdSet);

          elementDetailResponseDtos.forEach((element: Element) => {
            const { floor, itemId, itemType, x, y } = element;
            if (
              !itemsByFloor[floor] ||
              !itemsByFloor[floor].some((item) => item.itemId === itemId)
            ) {
              dispatch(
                addItem({
                  floor,
                  item: {
                    itemId,
                    itemType: itemType.toUpperCase(),
                    x,
                    y,
                  },
                })
              );
            }
          });

          console.log("성공: ", response);
        })
        .catch((error) => {
          if (error.response && error.response.status === 404) {
            return;
          } else {
            console.error("꾸미기 정보 요청 오류:", error);
          }
        });
    }
  }, []);

  useEffect(() => {
    if (!selectedItem) {
      return;
    }

    if (
      !(
        selectedItem.itemType === "SQUARE" ||
        selectedItem.itemType === "ROUNDED"
      )
    ) {
      return;
    }
    dispatch(setModalType("setting"));
    dispatch(setTitle(`테이블 정보 설정`));
    dispatch(setHandleButtonClick(handleSubmit));
    dispatch(
      setChildren(
        <GridCanvasModalStyled>
          <label>
            테이블 번호:
            <input
              id="tableId"
              type="number"
              inputMode="numeric"
              placeholder="테이블 번호 입력"
              value={selectedTableId}
              onChange={(e) => setSelectedTableId(e.target.value)}
            />
          </label>
          <label>
            최대 수용 인원:
            <input
              id="assignedSeats"
              type="number"
              // min={1}
              placeholder="최대 수용 인원 입력"
              value={
                selectedTableAssignedSeats !== undefined &&
                selectedTableAssignedSeats > 0
                  ? selectedTableAssignedSeats
                  : ""
              }
              onChange={(e) => {
                const value = e.target.value;

                if (value === "") {
                  setSelectedTableAssignedSeats(undefined);
                } else {
                  const numericValue = parseInt(value, 10);

                  if (numericValue >= 1) {
                    console.log(numericValue);
                    setSelectedTableAssignedSeats(numericValue);
                  } else if (numericValue < 1) {
                    console.log("1보다 작아서 1로 바꿔줄게용");
                    setSelectedTableAssignedSeats(1);
                  } else if (numericValue > 100) {
                    alert("입력하신 좌석 수가 너무 커요. 다시 확인해주세요!");
                    setSelectedTableAssignedSeats(100);
                  }
                }
              }}
            />
          </label>
        </GridCanvasModalStyled>
      )
    );
    dispatch(open());
  }, [selectedItem]);

  useEffect(() => {
    if (selectedItem) {
      dispatch(
        setChildren(
          <GridCanvasModalStyled>
            <label>
              테이블 번호:
              <input
                id="tableId"
                type="number"
                inputMode="numeric"
                placeholder="테이블 번호 입력"
                value={selectedTableId}
                onChange={(e) => setSelectedTableId(e.target.value)}
              />
            </label>
            <label>
              최대 수용 인원:
              <input
                id="assignedSeats"
                type="number"
                // min={1}
                placeholder="최대 수용 인원 입력"
                value={
                  selectedTableAssignedSeats !== undefined &&
                  selectedTableAssignedSeats > 0
                    ? selectedTableAssignedSeats
                    : ""
                }
                onChange={(e) => {
                  const value = e.target.value;

                  if (value === "") {
                    setSelectedTableAssignedSeats(undefined);
                  } else {
                    const numericValue = parseInt(value, 10);

                    if (numericValue >= 1) {
                      console.log(numericValue);
                      setSelectedTableAssignedSeats(numericValue);
                    } else if (numericValue < 1) {
                      console.log("1보다 작아서 1로 바꿔줄게용");
                      setSelectedTableAssignedSeats(1);
                    } else if (numericValue > 100) {
                      alert("입력하신 좌석 수가 너무 커요. 다시 확인해주세요!");
                      setSelectedTableAssignedSeats(100);
                    }
                  }
                }}
              />
            </label>
          </GridCanvasModalStyled>
        )
      );
    }
  }, [selectedTableId, selectedTableAssignedSeats]);

  useEffect(() => {
    if (selectedItem) {
      setSelectedTableId(String(selectedItem.tableId) || "");
      setSelectedTableAssignedSeats(selectedItem.assignedSeats || 2);
    }
  }, [selectedItem]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey) {
      e.preventDefault();
      const newScale = Math.min(Math.max(scale - e.deltaY * 0.01, 1), 3);
      setScale(newScale);
    }
  };

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setLastPos({
      x: e.clientX,
      y: e.clientY,
    });
  };

  const handleDragMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const currentX = e.clientX;
    const currentY = e.clientY;

    const deltaX = currentX - lastPos.x;
    const deltaY = currentY - lastPos.y;

    if (containerRef.current) {
      containerRef.current.scrollLeft -= deltaX;
      containerRef.current.scrollTop -= deltaY;
    }

    setLastPos({ x: currentX, y: currentY });
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleSubmit = () => {
    if (selectedItem && selectedItem.itemId) {
      const tableIdElement = document.querySelector(
        "#tableId"
      ) as HTMLInputElement;
      const assignedSeatsElement = document.querySelector(
        "#assignedSeats"
      ) as HTMLInputElement;
      const tableId = tableIdElement ? parseInt(tableIdElement.value, 10) : 0;
      const assignedSeats = assignedSeatsElement
        ? parseInt(assignedSeatsElement.value, 10)
        : 0;

      console.log("tableId: ", tableId);
      console.log("assignedSeats: ", assignedSeats);

      if (tableId < 1) {
        window.alert("1 이상의 테이블 번호를 입력해 주세요.");
        return;
      }

      if (assignedSeats < 1) {
        window.alert("1 이상의 인원 수를 입력해 주세요.");
        return;
      }

      if (tableId > 0 && tableIdSet.has(tableId)) {
        window.alert(
          `${tableId}번 테이블은 이미 등록되어 있어요.\n다른 번호를 입력해 주세요.`
        );
        return;
      }

      tableIdSet.add(tableId);
      console.log("추가 성공!: ", tableIdSet);

      dispatch(
        updateItem({
          floor: currentFloor,
          itemId: selectedItem.itemId,
          newData: {
            tableId,
            assignedSeats,
          },
        })
      );

      dispatch(close());
    } else {
      console.error("selectedItem이 설정되지 않았습니다.");
    }
  };

  const [, dropRef] = useDrop<DragItem>({
    accept: ["PALETTE_ITEM", "GRID_ITEM"],
    drop: (item, monitor) => {
      const offset = monitor.getClientOffset();
      if (containerRef.current && offset) {
        const containerRect = containerRef.current.getBoundingClientRect();

        const scrollLeft = containerRef.current.scrollLeft;
        const scrollTop = containerRef.current.scrollTop;

        const adjustedX = (offset.x - containerRect.left + scrollLeft) / scale;
        const adjustedY = (offset.y - containerRect.top + scrollTop) / scale;

        const x = Math.floor(adjustedX / gridSize) * gridSize;
        const y = Math.floor(adjustedY / gridSize) * gridSize;

        const occupied = isCellOccupied(store.getState(), currentFloor, x, y);

        if (occupied) {
          window.alert("중복 배치는 불가능합니다.");
          return;
        }

        // if (useStore.getState().isCellOccupied(currentFloor, x, y)) {
        //   window.alert("중복 배치는 불가능합니다.");
        //   return;
        // }

        if (item.type === "PALETTE_ITEM") {
          console.log("PALETTE_ITEM이야!");
          const selectedItem = paletteItems.find(
            (paletteItem) => paletteItem.itemId === item.itemId
          );

          console.log("selectedItem: ", selectedItem);

          if (selectedItem) {
            console.log("selectedItem: ", selectedItem);
            const newItemId = uuid();

            dispatch(
              addItem({
                floor: currentFloor,
                item: {
                  itemId: newItemId,
                  itemType: item.itemType,
                  x,
                  y,
                  icon: selectedItem.icon,
                },
              })
            );

            console.log(
              currentFloor + "층 아이템: ",
              JSON.stringify(itemsByFloor[currentFloor], null, 2)
            );

            if (
              selectedItem.itemType === "SQUARE" ||
              selectedItem.itemType === "ROUNDED"
            ) {
              setSelectedItem({
                ...selectedItem,
                itemId: newItemId,
                x,
                y,
              });
            }
          }
        } else if (item.type === "GRID_ITEM") {
          dispatch(
            updateItemPosition({
              floor: currentFloor,
              itemId: item.itemId,
              newX: x,
              newY: y,
            })
          );
        }

        setIsDragging(false);
      }
    },
  });

  const handleClick = (item: Item) => {
    setSelectedItem(item);
    if (item.itemType === "SQUARE" || item.itemType === "ROUNDED") {
      setSelectedTableId(String(item.tableId) || "");
      setSelectedTableAssignedSeats(item.assignedSeats || 0);

      dispatch(setModalType("setting"));
      dispatch(setTitle(`테이블 정보 설정`));

      dispatch(setHandleButtonClick(handleSubmit));
      dispatch(
        setChildren(
          <GridCanvasModalStyled>
            <label>
              테이블 번호:
              <input
                id="tableId"
                type="number"
                placeholder="테이블 번호 입력"
                value={selectedTableId}
                onChange={(e) => setSelectedTableId(e.target.value)}
              />
            </label>
            <label>
              최대 수용 인원:
              <input
                id="assignedSeats"
                type="number"
                // min={1}
                placeholder="최대 수용 인원 입력"
                value={
                  selectedTableAssignedSeats !== undefined &&
                  selectedTableAssignedSeats > 0
                    ? selectedTableAssignedSeats
                    : ""
                }
                onChange={(e) => {
                  const value = e.target.value;

                  if (value === "") {
                    setSelectedTableAssignedSeats(undefined);
                  } else {
                    const numericValue = parseInt(value, 10);

                    if (numericValue >= 1) {
                      console.log(numericValue);
                      setSelectedTableAssignedSeats(numericValue);
                    } else if (numericValue < 1) {
                      console.log("1보다 작아서 1로 바꿔줄게용");
                      setSelectedTableAssignedSeats(1);
                    } else if (numericValue > 100) {
                      alert("입력하신 좌석 수가 너무 커요. 다시 확인해주세요!");
                      setSelectedTableAssignedSeats(100);
                    }
                  }
                }}
              />
            </label>
          </GridCanvasModalStyled>
        )
      );
      dispatch(open());
    }
  };

  const handleCancel = () => {
    Object.keys(itemsByFloor).forEach((floor) => {
      dispatch(clearItemsByFloor(parseInt(floor, 10)));
    });

    tableIdSet.clear();

    dispatch(close());

    closeModal();
  };

  const handleGotoMain = () => {
    dispatch(setModalType("alert"));
    dispatch(setIsOneButton(false));
    dispatch(setAlertText("변경 사항을 저장하지 않고 나가시겠습니까?"));
    dispatch(setCancelText("취소"));
    dispatch(setConfirmText("확인"));
    dispatch(setHandleButtonClick(handleCancel));
    dispatch(open());
  };

  const handleSave = () => {
    dispatch(close());
    const size = (() => {
      switch (gridColumns) {
        case 5:
          return "SMALL";
        case 10:
          return "MEDIUM";
        case 15:
          return "LARGE";
      }
    })();

    const tableRegisterRequestDtos: TableRegisterRequestDto[] = [];
    const elementRegisterRequestDtos: ElementRegisterRequestDto[] = [];

    let isError = false;

    Object.keys(itemsByFloor).some((floor) => {
      const floorNumber = Number(floor);
      const items = itemsByFloor[floorNumber] || [];

      if (items.length > 0) {
        console.log("저장될 아이템 목록이야!: ", items);
        console.log("tableIdSet:", tableIdSet);
        items.some((item) => {
          if (item.itemType === "SQUARE" || item.itemType === "ROUNDED") {
            if (
              item.tableId === undefined ||
              isNaN(item.tableId) ||
              item.tableId === null
            ) {
              window.alert("모든 테이블의 번호를 입력해 주세요.");
              isError = true;
              return true;
            }

            if (
              item.assignedSeats === undefined ||
              isNaN(item.assignedSeats) ||
              item.assignedSeats == null
            ) {
              window.alert(
                "모든 테이블의 최대 수용 인원 정보를 입력해 주세요."
              );
              isError = true;
              return true;
            }

            tableRegisterRequestDtos.push({
              itemId: item.itemId,
              tableId: item.tableId,
              assignedSeats: item.assignedSeats,
              x: item.x,
              y: item.y,
              itemType: item.itemType,
              floor: parseInt(floor, 10),
            });
          } else {
            elementRegisterRequestDtos.push({
              itemId: item.itemId,
              itemType: item.itemType,
              x: item.x,
              y: item.y,
              floor: parseInt(floor, 10),
            });
          }
        });
      }
    });

    if (isError) {
      return;
    }

    console.log(
      "저장데이터: ",
      size,
      floorCnt,
      tableRegisterRequestDtos,
      elementRegisterRequestDtos
    );

    authClientInstance
      .post(
        `/api/restaurants/structure`,
        {
          size,
          floorCnt,
          tableRegisterRequestDtos,
          elementRegisterRequestDtos,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        if (response.status === 201) {
          window.alert("저장이 완료되었습니다.");
          dispatch(reRenderPlz());
          closeModal();
        }
      })
      .catch((error) => {
        window.alert("꾸미기 저장 실패");
        console.log("꾸미기 저장 실패: ", error);
        return;
      });
  };

  const handleCanvasSave = () => {
    dispatch(setModalType("alert"));
    dispatch(setIsOneButton(false));
    dispatch(setAlertText("변경 사항을 저장하시겠습니까?"));
    dispatch(setCancelText("취소"));
    dispatch(setConfirmText("확인"));
    dispatch(setHandleButtonClick(handleSave));
    dispatch(open());
  };

  return (
    <div
      style={{
        display: "flex",
      }}
    >
      <GridWrapperStyled
        ref={containerRef}
        onWheel={handleWheel}
        onMouseDown={handleDragStart}
        onMouseMove={handleDragMove}
        onMouseUp={handleDragEnd}
        $gridColumns={gridColumns}
        $gridRows={gridRows}
        $gridSize={gridSize}
        scale={scale}
      >
        <ZoomableGridWrapperStyled
          scale={scale}
          $gridColumns={gridColumns}
          $gridRows={gridRows}
          $gridSize={gridSize}
        >
          <GridBackgroundStyled
            ref={dropRef}
            $gridColumns={gridColumns}
            $gridRows={gridRows}
            $gridSize={gridSize}
            scale={scale}
          >
            {Array.from({ length: gridColumns * gridRows }).map((_, index) => (
              <GridCellStyled key={index} />
            ))}

            {Array.isArray(itemsByFloor[currentFloor])
              ? itemsByFloor[currentFloor].map((item) => (
                  <GridItem
                    key={item.itemId}
                    item={item}
                    gridSize={gridSize}
                    setSelectedItem={setSelectedItem}
                    onClick={handleClick}
                    currentFloor={currentFloor}
                  />
                ))
              : null}
          </GridBackgroundStyled>
        </ZoomableGridWrapperStyled>
        <ButtonWrapperStyled>
          <SaveButtonStyled onClick={handleCanvasSave} />
          <CancelButtonStyled onClick={handleGotoMain} />
        </ButtonWrapperStyled>
      </GridWrapperStyled>
    </div>
  );
};

const renderIcon = (itemType: string) => {
  const paletteItem = paletteItems.find((item) => item.itemType === itemType);

  if (!paletteItem || !paletteItem.icon) {
    return;
  }

  const IconComponent = paletteItem.icon;
  return (
    <IconComponent
      className="grid-item-icon"
      style={{ width: "100%", height: "100%" }}
    />
  );
};

const GridItem = ({
  item,
  gridSize,
  onClick,
  currentFloor,
  setSelectedItem,
}: GridItemProps) => {
  const dispatch = useDispatch();
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "GRID_ITEM",
    item: { itemId: item.itemId, type: "GRID_ITEM" },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  console.log("isDragging: ", isDragging);

  const deleteTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (isDragging) {
      if (deleteTimeoutRef.current) {
        clearTimeout(deleteTimeoutRef.current);
        deleteTimeoutRef.current = null;
      }
    }
  }, [isDragging]);

  const handlePointerDown = (item: Item) => {
    console.log(item);

    deleteTimeoutRef.current = window.setTimeout(() => {
      dispatch(setModalType("alert"));
      dispatch(setIsOneButton(false));
      dispatch(setAlertText("배치된 아이템을 삭제하시겠습니까?"));
      dispatch(setCancelText("취소"));
      dispatch(setConfirmText("확인"));
      dispatch(
        setHandleButtonClick(() =>
          dispatch(removeItem({ floor: currentFloor, itemId: item.itemId }))
        )
      );
      dispatch(open());
    }, 2000);
    if (item.itemType === "SQUARE" || item.itemType === "ROUNDED") {
      tableIdSet.delete(item.tableId);
    }
  };

  const handlePointerUp = () => {
    if (deleteTimeoutRef.current !== null) {
      clearTimeout(deleteTimeoutRef.current);
      deleteTimeoutRef.current = null;
    }
  };

  return (
    <GridItemStyled
      ref={drag}
      gridSize={gridSize}
      $isDragging={isDragging}
      x={item.x}
      y={item.y}
      onClick={() => onClick(item)}
      onPointerDown={() => handlePointerDown(item)}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {renderIcon(item.itemType)}
    </GridItemStyled>
  );
};

export default GridCanvas;
