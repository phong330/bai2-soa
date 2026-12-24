import { Body, Controller, Headers, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateOrderItemsDto } from './order.dto';
import { OrdersService } from './orders.service';

/**
 * =====================================================================
 * CONTROLLER BÀI TH 6: QUẢN LÝ CHI TIẾT ĐƠN HÀNG (POST /order_items)
 * Đáp ứng đúng endpoint đề Bài TH 6: POST localhost:3002/order_items
 * =====================================================================
 */
@UseGuards(JwtAuthGuard)
@Controller('order_items')
export class OrderItemsController {
  constructor(private readonly ordersService: OrdersService) {}

  /**
   * [POST] /order_items
   * Thêm 1 hoặc danh sách sản phẩm { product_id, quantity, unit_price } vào đơn hàng
   */
  @Post()
  createOrderItems(
    @Body() dto: CreateOrderItemsDto,
    @Headers('authorization') authorization?: string,
  ) {
    return this.ordersService.createOrderItems(dto, authorization);
  }
}
