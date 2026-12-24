/**
 * =====================================================================
 * KỊCH BẢN KIỂM THỬ TỰ ĐỘNG BÀI THỰC HÀNH SỐ 6 (SOA)
 * Kết nối toàn bộ quy trình bán hàng qua 4 dịch vụ độc lập:
 *   Auth (:3000) -> Product (:3001) -> Order (:3002) -> Report (:3003)
 * Chạy bằng 1 lệnh duy nhất:  node test-soa-bai6.js
 * =====================================================================
 */

const AUTH_URL = 'http://localhost:3000';
const PRODUCT_URL = 'http://localhost:3001';
const ORDER_URL = 'http://localhost:3002';
const REPORT_URL = 'http://localhost:3003';

const fmt = (n) => new Intl.NumberFormat('vi-VN').format(Number(n || 0));

async function request(method, url, token, body) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = text;
  }

  if (!res.ok) {
    throw new Error(`[HTTP ${res.status}] ${method} ${url} -> ${JSON.stringify(data)}`);
  }
  return { status: res.status, data };
}

async function runBai6Test() {
  console.log('===================================================================');
  console.log('   KỊCH BẢN KIỂM THỬ BÀI THỰC HÀNH 6 - KẾT NỐI QUY TRÌNH SOA      ');
  console.log('===================================================================\n');

  // Bước 0: Đăng nhập lấy JWT Token từ Auth Service (:3000)
  console.log('[Bước 0] Đăng nhập Auth Service (POST :3000/login)...');
  const loginRes = await request('POST', `${AUTH_URL}/login`, null, {
    userName: 'admin',
    password: 'MTIzNDU2',
  });
  const token = loginRes.data.token;
  console.log(`   => PASS (HTTP ${loginRes.status}) | Token: ${token.slice(0, 28)}...\n`);

  // Bước 1: Khách hàng chọn sản phẩm (GET :3001/products)
  console.log('[Bước 1] Chọn sản phẩm (GET :3001/products)...');
  const prodRes = await request('GET', `${PRODUCT_URL}/products`, token);
  const products = prodRes.data;
  const chosen = products.find((p) => Number(p.quantity) >= 2) || products[0];
  if (!chosen) throw new Error('Không có sản phẩm nào trong ProductDB!');
  const buyQty = 1;
  const oldStock = Number(chosen.quantity);
  console.log(
    `   => PASS (HTTP ${prodRes.status}) | Tìm thấy ${products.length} SP. Chọn mua: #${chosen.id} "${chosen.name}" (Giá: ${fmt(chosen.price)} VND, Tồn hiện tại: ${oldStock})\n`,
  );

  // Bước 2a: Tạo đơn hàng (POST :3002/orders)
  console.log('[Bước 2a] Tạo đơn hàng (POST :3002/orders)...');
  const orderRes = await request('POST', `${ORDER_URL}/orders`, token, {
    customer_name: 'Nguyen Van Test Bai 6',
    customer_email: 'testbai6@gmail.com',
  });
  const orderId = orderRes.data.id;
  console.log(
    `   => PASS (HTTP ${orderRes.status}) | Đã tạo Order #${orderId} | Khách: ${orderRes.data.customerName} (${orderRes.data.customerEmail})\n`,
  );

  // Bước 2b: Thêm sản phẩm vào đơn hàng (POST :3002/order_items)
  console.log('[Bước 2b] Thêm sản phẩm vào đơn (POST :3002/order_items)...');
  const addItemsRes = await request('POST', `${ORDER_URL}/order_items`, token, {
    order_id: orderId,
    items: [
      {
        product_id: chosen.id,
        quantity: buyQty,
        unit_price: Number(chosen.price),
      },
    ],
  });
  console.log(
    `   => PASS (HTTP ${addItemsRes.status}) | Tổng tiền đơn #${orderId}: ${fmt(addItemsRes.data.order.totalAmount)} VND\n`,
  );

  // Bước 2c: Cập nhật lại số lượng tồn kho sản phẩm (PUT :3001/products/:id)
  const newStock = oldStock - buyQty;
  console.log(`[Bước 2c] Cập nhật tồn kho (PUT :3001/products/${chosen.id})...`);
  const stockRes = await request('PUT', `${PRODUCT_URL}/products/${chosen.id}`, token, {
    quantity: newStock,
  });
  console.log(
    `   => PASS (HTTP ${stockRes.status}) | Tồn kho "${chosen.name}": ${oldStock} -> ${stockRes.data.quantity}\n`,
  );

  // Bước 3: Cập nhật trạng thái đơn hàng khi thanh toán & vận chuyển (PUT :3002/orders/:id)
  console.log(`[Bước 3] Thanh toán & Vận chuyển hoàn tất (PUT :3002/orders/${orderId})...`);
  const completeRes = await request('PUT', `${ORDER_URL}/orders/${orderId}`, token, {
    status: 'completed',
  });
  console.log(
    `   => PASS (HTTP ${completeRes.status}) | Trạng thái đơn #${orderId}: ${completeRes.data.status}\n`,
  );

  // Lấy giá vốn từ Report Service để tính cost chính xác
  const costsRes = await request('GET', `${REPORT_URL}/reports/costs`, token);
  const costRow = costsRes.data.find((c) => c.productId === chosen.id);
  const unitCost = costRow ? Number(costRow.costPrice) : Math.round(Number(chosen.price) * 0.7);
  const revenue = Number(chosen.price) * buyQty;
  const cost = unitCost * buyQty;

  // Bước 4a: Tạo báo cáo cho đơn hàng (POST :3003/reports/orders)
  console.log('[Bước 4a] Tạo báo cáo đơn hàng (POST :3003/reports/orders)...');
  const repOrderRes = await request('POST', `${REPORT_URL}/reports/orders`, token, {
    order_id: orderId,
    customer_name: 'Nguyen Van Test Bai 6',
    items: [
      {
        product_id: chosen.id,
        total_sold: buyQty,
        revenue,
        cost,
      },
    ],
  });
  console.log(
    `   => PASS (HTTP ${repOrderRes.status}) | Report #${repOrderRes.data.reportId} | Doanh thu: ${fmt(repOrderRes.data.totalRevenue)} | Chi phí: ${fmt(repOrderRes.data.totalCost)} | Lãi: ${fmt(repOrderRes.data.totalProfit)} VND\n`,
  );

  // Bước 4b: Tạo báo cáo cho sản phẩm (POST :3003/reports/products)
  console.log('[Bước 4b] Tạo báo cáo sản phẩm (POST :3003/reports/products)...');
  const repProdRes = await request('POST', `${REPORT_URL}/reports/products`, token, {
    product_id: chosen.id,
    total_sold: buyQty,
    revenue,
    cost,
  });
  console.log(
    `   => PASS (HTTP ${repProdRes.status}) | Report #${repProdRes.data.reportId} | Đã lưu ${repProdRes.data.savedCount} dòng báo cáo sản phẩm\n`,
  );

  // Bước 5: Thống kê bán hàng (4 API GET theo đề Bài 6)
  console.log('[Bước 5] Kiểm thử 4 API Thống kê bán hàng...');
  const allOrdersRep = await request('GET', `${REPORT_URL}/reports/orders`, token);
  const oneOrderRep = await request('GET', `${REPORT_URL}/reports/orders/${orderId}`, token);
  const allProdsRep = await request('GET', `${REPORT_URL}/reports/products`, token);
  const oneProdRep = await request('GET', `${REPORT_URL}/reports/products/${chosen.id}`, token);

  console.log(`   - GET /reports/orders           => PASS (HTTP ${allOrdersRep.status}) | Tổng ${allOrdersRep.data.length} đơn hàng`);
  console.log(
    `   - GET /reports/orders/${orderId}        => PASS (HTTP ${oneOrderRep.status}) | Trạng thái: ${oneOrderRep.data.status}, Doanh thu: ${fmt(oneOrderRep.data.revenue)} VND, Lãi: ${fmt(oneOrderRep.data.profit)} VND`,
  );
  console.log(`   - GET /reports/products         => PASS (HTTP ${allProdsRep.status}) | Tổng ${allProdsRep.data.length} sản phẩm`);
  console.log(
    `   - GET /reports/products/${chosen.id}      => PASS (HTTP ${oneProdRep.status}) | "${oneProdRep.data.productName}" - Tồn: ${oneProdRep.data.inventoryQuantity}, Đã bán: ${oneProdRep.data.soldQuantity}, Doanh thu: ${fmt(oneProdRep.data.revenue)} VND`,
  );

  console.log('\n===================================================================');
  console.log('   TẤT CẢ QUY TRÌNH BÀI THỰC HÀNH 6 (SOA) ĐÃ PASS 100%!           ');
  console.log('===================================================================');
}

runBai6Test().catch((err) => {
  console.error('\n[LỖI KIỂM THỬ BÀI 6]:', err.message);
  process.exit(1);
});
