// src/components/MenuModal.tsx
import React, { useState } from 'react';
import { ModalOverlay, ModalContent, Input, ButtonGroup, ConfirmButton, CancelButton } from './MenuAddModal.ts';

const MenuModal = ({ onClose, onSubmit }) => {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState(null); 
    const [imagePreview, setImagePreview] = useState(''); 
  
    const handleConfirm = () => {
      if (name && price && description) {
        onSubmit({ name, price, description, image });
        setName('');
        setPrice('');
        setDescription('');
        setImage(null);
        setImagePreview('');
      }
    };
  
    const handleImageChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        setImage(file);
        setImagePreview(URL.createObjectURL(file));
      }
    };
  
    return (
      <ModalOverlay>
        <ModalContent>
          <h3>새 메뉴 추가</h3>
          <Input
            type="text"
            placeholder="메뉴 이름"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            type="text"
            placeholder="가격"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <Input
            type="text"
            placeholder="설명"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          
          <Input type="file" accept="image/*" onChange={handleImageChange} />
          
          {imagePreview && <ImagePreview src={imagePreview} alt="미리보기 이미지" />}
          
          <ButtonGroup>
            <ConfirmButton onClick={handleConfirm}>추가</ConfirmButton>
            <CancelButton onClick={onClose}>취소</CancelButton>
          </ButtonGroup>
        </ModalContent>
      </ModalOverlay>
    );
  };
  
  export default MenuModal;