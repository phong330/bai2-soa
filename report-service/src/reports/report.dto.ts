import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  Min,
  ValidateNested,
} from 'class-validator';

export class SetCostPriceDto {
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'costPrice phải là số hợp lệ' })
  @Min(0, { message: 'costPrice không được âm' })
  costPrice!: number;
}

export class GenerateReportDto {
  @IsOptional()
  @IsString({ message: 'title phải là chuỗi' })
  @Length(1, 255, { message: 'title từ 1 đến 255 ký tự' })
  title?: string;
}

/**
 * DTO từng mục báo cáo sản phẩm / đơn hàng theo đề Bài TH 6:
 * { product_id, total_sold, revenue, cost }
 */
export class ReportMetricItemDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  product_id?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  productId?: number;

  @IsOptional()
  @IsString()
  product_name?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  total_sold?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  quantity?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  revenue?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  cost?: number;
}

/**
 * DTO cho API Bài TH 6: POST /reports/orders và POST /reports/products
 * Hỗ trợ gửi 1 mục trực tiếp hoặc gửi mảng items
 */
export class CreateReportRecordDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  order_id?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  orderId?: number;

  @IsOptional()
  @IsString()
  customer_name?: string;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  product_id?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  productId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  total_sold?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  revenue?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  cost?: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ReportMetricItemDto)
  items?: ReportMetricItemDto[];
}
