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
  isSelected: boolean;
  isEditing: boolean;
  editingName: string;
  onEdit: () => void;
  onEditChange: (newName: string) => void;
  onConfirmEdit: () => void;
  onCancelEdit: () => void;
  onDelete: () => void;
  onClick?: () => void;
}

const CategoryItem: React.FC<CategoryItemProps> = ({
  name,
  isSelected,
  isEditing,
  editingName,
  onEdit,
  onEditChange,
  onConfirmEdit,
  onCancelEdit,
  onDelete,
  onClick,
}) => {
  return (
    <CategoryItemContainer
      onClick={!isEditing && onClick ? onClick : undefined}
      style={{
        backgroundColor: isSelected ? '#d3d3d3' : '#f9f9f9', // 선택 시 색상과 기본 색상 지정
      }}
    >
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
            <IconButton onClick={(e) => { e.stopPropagation(); onEdit(); }}>
              <img src={Edit} alt="Edit" />
            </IconButton>
            <IconButton onClick={(e) => { e.stopPropagation(); onDelete(); }}>
              <img src={Delete} alt="Delete" />
            </IconButton>
          </ButtonGroup>
        </>
      )}
    </CategoryItemContainer>
  );
};

export default CategoryItem;
