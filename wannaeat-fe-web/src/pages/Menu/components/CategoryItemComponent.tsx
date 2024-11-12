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
}) => {
  return (
    <CategoryItemContainer>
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
            <IconButton onClick={onEdit}>
              <img src={Edit} alt="Edit" />
            </IconButton>
            <IconButton onClick={onDelete}>
              <img src={Delete} alt="Delete" />
            </IconButton>
          </ButtonGroup>
        </>
      )}
    </CategoryItemContainer>
  );
};

export default CategoryItem;
