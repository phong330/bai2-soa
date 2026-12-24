import { Transform, Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  Min,
  ValidateNested,
} from 'class-validator';
import { OrderStatus } from './order.entity';

const toUpperStatus = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim().toUpperCase() : value;

export class OrderItemDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'productId phải là số nguyên' })
  @Min(1, { message: 'productId phải lớn hơn hoặc bằng 1' })
  productId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'product_id phải là số nguyên' })
  @Min(1, { message: 'product_id phải lớn hơn hoặc bằng 1' })
  product_id?: number;

  @Type(() => Number)
  @IsInt({ message: 'quantity phải là số nguyên' })
  @Min(1, { message: 'quantity phải lớn hơn hoặc bằng 1' })
  quantity!: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'unitPrice phải là số hợp lệ' })
  @Min(0, { message: 'unitPrice không được âm' })
  unitPrice?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'unit_price phải là số hợp lệ' })
  @Min(0, { message: 'unit_price không được âm' })
  unit_price?: number;
}

export class CreateOrderDto {
  @IsOptional()
  @IsString({ message: 'customerName phải là chuỗi ký tự' })
  @Length(1, 255, { message: 'customerName phải từ 1 đến 255 ký tự' })
  customerName?: string;

  @IsOptional()
  @IsString({ message: 'customer_name phải là chuỗi ký tự' })
  @Length(1, 255, { message: 'customer_name phải từ 1 đến 255 ký tự' })
  customer_name?: string;

  @IsOptional()
  @IsString({ message: 'customerEmail phải là chuỗi ký tự' })
  @Length(0, 255, { message: 'customerEmail tối đa 255 ký tự' })
  customerEmail?: string;

  @IsOptional()
  @IsString({ message: 'customer_email phải là chuỗi ký tự' })
  @Length(0, 255, { message: 'customer_email tối đa 255 ký tự' })
  customer_email?: string;

  @IsOptional()
  @IsArray({ message: 'items phải là mảng danh sách sản phẩm' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items?: OrderItemDto[];
}

export class UpdateOrderDto {
  @IsOptional()
  @IsString({ message: 'customerName phải là chuỗi ký tự' })
  @Length(1, 255, { message: 'customerName phải từ 1 đến 255 ký tự' })
  customerName?: string;

  @IsOptional()
  @IsString({ message: 'customer_name phải là chuỗi ký tự' })
  @Length(1, 255, { message: 'customer_name phải từ 1 đến 255 ký tự' })
  customer_name?: string;

  @IsOptional()
  @IsString({ message: 'customerEmail phải là chuỗi ký tự' })
  @Length(0, 255, { message: 'customerEmail tối đa 255 ký tự' })
  customerEmail?: string;

  @IsOptional()
  @IsString({ message: 'customer_email phải là chuỗi ký tự' })
  @Length(0, 255, { message: 'customer_email tối đa 255 ký tự' })
  customer_email?: string;

  @IsOptional()
  @Transform(toUpperStatus)
  @IsEnum(OrderStatus, {
    message: 'status phải là một trong: PENDING, CONFIRMED, SHIPPED, COMPLETED, CANCELLED',
  })
  status?: OrderStatus;

  @IsOptional()
  @IsArray({ message: 'items phải là mảng danh sách sản phẩm' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items?: OrderItemDto[];
}

export class UpdateOrderStatusDto {
  @Transform(toUpperStatus)
  @IsEnum(OrderStatus, {
    message: 'status phải là một trong: PENDING, CONFIRMED, SHIPPED, COMPLETED, CANCELLED',
  })
  status!: OrderStatus;
}

export class AddOrderItemDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'productId phải là số nguyên' })
  @Min(1, { message: 'productId phải lớn hơn hoặc bằng 1' })
  productId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'product_id phải là số nguyên' })
  @Min(1, { message: 'product_id phải lớn hơn hoặc bằng 1' })
  product_id?: number;

  @Type(() => Number)
  @IsInt({ message: 'quantity phải là số nguyên' })
  @Min(1, { message: 'quantity phải lớn hơn hoặc bằng 1' })
  quantity!: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  unitPrice?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  unit_price?: number;
}

/**
 * DTO cho API Bài TH 6: POST /order_items
 * Hỗ trợ thêm 1 sản phẩm hoặc danh sách nhiều sản phẩm vào đơn hàng
 */
export class CreateOrderItemsDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'order_id phải là số nguyên' })
  @Min(1)
  order_id?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'orderId phải là số nguyên' })
  @Min(1)
  orderId?: number;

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
  @Min(1)
  quantity?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  unit_price?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  unitPrice?: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items?: OrderItemDto[];

  @IsOptional()
  @IsBoolean()
  updateStock?: boolean;
}

export class UpdateOrderItemDto {
  @Type(() => Number)
  @IsInt({ message: 'quantity phải là số nguyên' })
  @Min(1, { message: 'quantity phải lớn hơn hoặc bằng 1' })
  quantity!: number;
}
