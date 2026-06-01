export interface Crop {
  id: string;
  pondId: string;
  startDate: string;
  plannedEndDate: string;
  actualEndDate: string | null;
  shrimpQuantity: number | null;
  density: number | null;
  shrimpSize: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface ActiveCrop extends Crop {
  cropDay: number;
  pondArea: number | null;
}

export interface CropListResponse {
  crops: Crop[];
  total: number;
}

export interface CreateCropDto {
  pondId: string;
  startDate: string;
  plannedEndDate: string;
  shrimpQuantity?: number | null;
  density?: number | null;
  shrimpSize?: number | null;
}

export type UpdateCropDto = Partial<CreateCropDto> & {
  actualEndDate?: string | null;
};
