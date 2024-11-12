import React from 'react';
import {
  CategoryItemContainer,
  ButtonGroup,
  EditInput,
  IconButton,
  ConfirmButton,
  CancelButton,
} from './CategoryItemComponent.ts';
import Edit from '@/assets/menu/Edit.svg';
import Delete from '@/assets/menu/Delete.svg';

interface CategoryItemProps {
  name: string;
  isEditing: boolean;
  editingName: string;
  onEdit: () => void;
  onEditChange: (newName: string) => void;
  onConfirmEdit: () => void;
  onCancelEdit: () => void;
  onDelete: () => void;
  onClick?: () => void; // 선택적 onClick prop으로 변경
}

const CategoryItem: React.FC<CategoryItemProps> = ({
  name,
  isEditing,
  editingName,
  onEdit,
  onEditChange,
  onConfirmEdit,
  onCancelEdit,
  onDelete,
  onClick, // onClick prop (optional로 설정)
}) => {
  return (
    <CategoryItemContainer onClick={!isEditing && onClick ? onClick : undefined}> {/* 클릭 시 onClick 호출 */}
      {isEditing ? (
        <>
          <EditInput
            type="text"
            value={editingName}
            onChange={(e) => onEditChange(e.target.value)}
            placeholder="Edit category name"
          />
          <ButtonGroup>
            <ConfirmButton onClick={onConfirmEdit}>확인</ConfirmButton>
            <CancelButton onClick={onCancelEdit}>취소</CancelButton>
          </ButtonGroup>
        </>
      ) : (
        <>
          <span>{name}</span>
          <ButtonGroup>
            <IconButton onClick={(e) => { e.stopPropagation(); onEdit(); }}> {/* stopPropagation으로 부모 클릭 방지 */}
              <img src={Edit} alt="Edit" />
            </IconButton>
            <IconButton onClick={(e) => { e.stopPropagation(); onDelete(); }}> {/* stopPropagation으로 부모 클릭 방지 */}
              <img src={Delete} alt="Delete" />
            </IconButton>
          </ButtonGroup>
        </>
      )}
    </CategoryItemContainer>
  );
};

export default CategoryItem;
