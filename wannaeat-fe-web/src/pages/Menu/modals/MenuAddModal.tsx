import React, { useState } from 'react';
import { ModalOverlay, ModalContent, Input, ButtonGroup, ConfirmButton, CancelButton, ImagePreview, PlusContainer, PlusIcon, HiddenFileInput } from './MenuAddModal';
import Plus from '@/assets/menu/Plus.svg';

interface MenuModalProps {
  onClose: () => void;
  onSubmit: (menu: { name: string; price: string; description: string; image: File | null }) => void;
}

const MenuModal: React.FC<MenuModalProps> = ({ onClose, onSubmit }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');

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

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const triggerFileInput = () => {
    document.getElementById('fileInput')?.click();
  };

  return (
    <ModalOverlay>
      <ModalContent>
        <h3>새 메뉴 추가</h3>
        <br/>
        <Input
          type="text"
          placeholder="메뉴 이름"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br/>
        <Input
          type="text"
          placeholder="가격"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <br/>
        <Input
          type="text"
          placeholder="설명"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <HiddenFileInput
          id="fileInput"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />
        
        <br/>
        <PlusContainer>
          <span>사진 추가</span>
          <PlusIcon src={Plus} alt="이미지 추가" onClick={triggerFileInput} />
        </PlusContainer>
        <br/>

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
