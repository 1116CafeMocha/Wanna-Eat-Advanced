import React, { useState } from 'react';
import {
  ModalOverlay, ModalContent, Input, ButtonGroup, ConfirmButton,
  CancelButton, ImagePreview, PlusContainer, PlusIcon, HiddenFileInput, Select, AICorrectionButton
} from './MenuAddModal';
import Plus from '@/assets/menu/Plus.svg';
import { editImage } from '@/api/menu/menu.ts';

interface Category {
  menuCategoryId: number;
  menuCategoryName: string;
}

interface MenuModalProps {
  onClose: () => void;
  onSubmit: (menu: { menuName: string; menuPrice: number; menuDescription: string; menuImage: File | null; menuCategoryId: number }) => void;
  categories: Category[];
}

const MenuModal: React.FC<MenuModalProps> = ({ onClose, onSubmit, categories }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isAICorrected, setIsAICorrected] = useState(false);
  const [animationTrigger, setAnimationTrigger] = useState(false);

  const handleConfirm = () => {
    if (name && price && description && categoryId) {
      const newMenu = {
        menuName: name,
        menuPrice: parseInt(price, 10),
        menuDescription: description,
        menuImage: image,
        menuCategoryId: parseInt(categoryId, 10),
      };

      onSubmit(newMenu);
      setName('');
      setPrice('');
      setDescription('');
      setCategoryId('');
      setImage(null);
      setImagePreview('');
      setIsAICorrected(false);
      onClose();
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
      setAnimationTrigger(true); // 애니메이션 트리거
      setTimeout(() => setAnimationTrigger(false), 1000); // 1초 후 트리거 해제
      setIsAICorrected(false); // 새 이미지가 업로드될 때 AI 보정 상태 초기화
    }
  };

  const triggerFileInput = () => {
    document.getElementById('fileInput')?.click();
  };

  const handleAICorrection = async () => {
    if (!image) return;

    try {
      const correctedImageBlob = await editImage(image);

      if (correctedImageBlob) {
        const correctedFile = new File([correctedImageBlob], image.name, { type: image.type });
        setImage(correctedFile); // 보정된 이미지 파일로 업데이트
        setImagePreview(URL.createObjectURL(correctedImageBlob)); // 미리보기를 보정된 이미지로 변경

        setAnimationTrigger(true); // 애니메이션 트리거 활성화
        setTimeout(() => setAnimationTrigger(false), 1000); // 1초 후 트리거 해제

        setIsAICorrected(true);
      }
    } catch (error) {
      console.error("Failed to apply AI correction:", error);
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

        <Select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          <option value="">카테고리 선택</option>
          {categories.map((category) => (
            <option key={category.menuCategoryId} value={category.menuCategoryId}>
              {category.menuCategoryName}
            </option>
          ))}
        </Select>

        <HiddenFileInput
          id="fileInput"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />

        <PlusContainer>
          <span>사진 추가</span>
          <PlusIcon src={Plus} alt="이미지 추가" onClick={triggerFileInput} />
        </PlusContainer>

        {imagePreview && (
          <div style={{ display: 'flex', alignItems: 'center', marginTop: '1rem' }}>
            <ImagePreview
              src={imagePreview}
              alt="미리보기 이미지"
              className={animationTrigger ? 'animate' : ''}
            />
            <AICorrectionButton onClick={handleAICorrection} disabled={isAICorrected}>
              AI 보정
            </AICorrectionButton>
          </div>
        )}

        <ButtonGroup>
          <ConfirmButton onClick={handleConfirm}>추가</ConfirmButton>
          <CancelButton onClick={onClose}>취소</CancelButton>
        </ButtonGroup>
      </ModalContent>
    </ModalOverlay>
  );
};

export default MenuModal;