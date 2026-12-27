# Bt02 – Ứng dụng Express quản lý sản phẩm


## Cài đặt và chạy trên máy cá nhân (localhost)

###  Các lệnh thực hiện

```bash
# 2. Cài dependencies
npm install

# 3. Chạy ứng dụng
npm start
```

###  Kết quả khi chạy thành công


Terminal hiển thị:

```
✅ TechShop VN – http://localhost:3000
```

Mở trình duyệt tại: **`http://localhost:3000`** → tự động chuyển về `/products`.

<img width="1261" height="706" alt="{3C05CA0E-A25C-4EFF-B085-FE442B5D90EA}" src="https://github.com/user-attachments/assets/50f9a846-051a-4f61-9080-c9161225af9b" />

###  Các lệnh kiểm thử nhanh

```bash
# Danh sách sản phẩm
curl -s http://localhost:3000/products | grep -o "iPhone 15"

# Chi tiết
curl -s http://localhost:3000/products/SP001 | grep -o "iPhone 15"

# 404 khi ID sai
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/products/SP999
# → 404

# Tìm kiếm
curl -s "http://localhost:3000/search?name=iphone" | grep -o "iPhone 15"
curl -s "http://localhost:3000/search?name=xyz" | grep -o "Không tìm thấy"

# Lọc giá
curl -s "http://localhost:3000/filter?maxPrice=5000000" | grep -oE "MX Master|Keychron"
curl -s "http://localhost:3000/filter?category=laptop" | grep -oE "MacBook|Dell"

# Lọc sai tham số
curl -s -o /dev/null -w "%{http_code}\n" "http://localhost:3000/filter?maxPrice=abc"
# → 400

# API JSON
curl -s http://localhost:3000/api/products | head -c 200
```

##  Ảnh chạy các bước và kết quả cuối cùng

> **Hướng dẫn chụp ảnh**: tạo thư mục `docs/` trong repo và lưu ảnh với đúng tên bên dưới. Có thể dùng Snipping Tool (Windows), Cmd+Shift+4 (macOS), hoặc `gnome-screenshot` (Linux).

###  Các bước chạy trên máy cá nhân

#### Bước 1 – Cài đặt dependencies

```bash
npm install
```

<img width="441" height="117" alt="{B458CDA3-F025-4C90-B388-181090CD6815}" src="https://github.com/user-attachments/assets/18c7ba08-7b1d-4c88-b9a5-aeb2cf41c3b9" />


*Ảnh: Terminal sau khi chạy `npm install` thành công.*

#### Bước 2 – Khởi động server

```bash
npm start
```

Terminal hiển thị:

```
✅ TechShop VN – http://localhost:3000
```

### 5.2. Kết quả từng chức năng

#### Danh sách sản phẩm – `/products`



*Ảnh: Trang `/products` hiển thị 10 sản phẩm, ảnh thumbnail, form tìm kiếm và form lọc.*

#### Chi tiết sản phẩm – `/products/SP001`

<img width="1265" height="714" alt="{ACCBAF85-7AC2-4E07-91F7-8F06A9B9CB2C}" src="https://github.com/user-attachments/assets/c93cd2c9-ce81-4887-b28c-ed1245d09072" />


*Ảnh: Trang chi tiết iPhone 15 với ảnh lớn và 2 nút Sửa / Xóa.*

#### Tìm kiếm – `/search?name=iphone`

<img width="1266" height="712" alt="{2128EFFB-7811-4E4E-9D03-C8AA9FC37E20}" src="https://github.com/user-attachments/assets/9ff4b32c-3de9-4b77-9019-ba0d91493070" />


*Ảnh: Kết quả tìm kiếm "iphone" – 1 sản phẩm: iPhone 15.*

#### Tìm kiếm không khớp – `/search?name=xyz`

<img width="1263" height="708" alt="{6AC3AD02-622E-4F46-83B2-17BF59546B2C}" src="https://github.com/user-attachments/assets/5816230c-155a-4731-9119-32463aaa3aab" />


*Ảnh: Thông báo "Không tìm thấy sản phẩm nào phù hợp."*

#### Lọc theo giá – `/filter?maxPrice=5000000`

<img width="1259" height="706" alt="{841F277D-5382-4261-AE75-6ACAF05D3A08}" src="https://github.com/user-attachments/assets/2908f4b2-821b-466e-b760-5a0beb617460" />


*Ảnh: Kết quả lọc giá ≤ 5.000.000 ₫ – 3 sản phẩm.*

#### Lọc kết hợp + sắp xếp – `/filter?maxPrice=20000000&category=Điện thoại&sort=price_asc`

<img width="1259" height="705" alt="{5E94FABC-E66E-4625-9B29-12F0757EC075}" src="https://github.com/user-attachments/assets/714cf0e4-44bb-459e-9eee-fd4d59dcd181" />


*Ảnh: Kết quả lọc giá + danh mục + sắp xếp theo giá tăng dần.*

#### Xử lý không tìm thấy – `/products/SP999`

<img width="1259" height="710" alt="{295CAC5F-EF09-4453-AD9A-3B12FFF62359}" src="https://github.com/user-attachments/assets/edce0959-f3d5-4459-b90c-a32423642d44" />

*Ảnh: Trang 404 – "Không tìm thấy sản phẩm có mã SP999".*

#### Thêm sản phẩm – `/products/new`

<img width="1262" height="709" alt="{4DD09F0E-3BD0-43CC-8AFC-0A25789ECD11}" src="https://github.com/user-attachments/assets/13d49bb7-5488-43c4-b233-10768b553c2d" />


*Ảnh: Form thêm sản phẩm mới.*

<img width="1263" height="711" alt="{CDB818E4-FFE8-493E-A3F8-2C3269BD2DF9}" src="https://github.com/user-attachments/assets/2649c7ff-20c2-4b53-9e06-1f010c998b96" />


*Ảnh: Trang chi tiết sản phẩm vừa thêm (SP011) sau khi redirect.*

#### Sửa sản phẩm – `/products/SP001/edit`

<img width="1262" height="709" alt="{E5899858-CCA9-4F88-BD9A-D4D8EFF3F3D7}" src="https://github.com/user-attachments/assets/a76aac41-8dcd-44f4-bfe9-e6300552461c" />


*Ảnh: Form sửa điền sẵn dữ liệu cũ.*

<img width="1263" height="707" alt="{A4934DAF-C389-4781-B99D-0E4DE66ADC34}" src="https://github.com/user-attachments/assets/482ff1c2-263e-44d7-9894-49a6c02f61b3" />


*Ảnh: Chi tiết sản phẩm sau khi lưu thay đổi.*

#### Xóa sản phẩm – `POST /products/SP010/delete`

<img width="1263" height="709" alt="{F8895504-EECE-4CDC-80F0-45F78B36C9DC}" src="https://github.com/user-attachments/assets/42b0586c-1b73-4930-a784-8148c4d6f9fe" />


*Ảnh: Danh sách sau khi xóa SP010 (còn 9 sản phẩm).*

### 5.3. Tổng kết kết quả cuối cùng trên localhost

| Chức năng | Route | Trạng thái |
|---|---|---|
| Danh sách 10 SP | `/products` | ✅ |
| Chi tiết SP | `/products/SP001` | ✅ |
| 404 SP sai | `/products/SP999` | ✅ |
| Tìm kiếm | `/search?name=iphone` | ✅ |
| Tìm không khớp | `/search?name=xyz` | ✅ |
| Lọc giá | `/filter?maxPrice=5000000` | ✅ |
| Lọc kết hợp | `/filter?maxPrice=20000000&category=Điện thoại&sort=price_asc` | ✅ |
| Lọc sai tham số | `/filter?maxPrice=abc` → 400 | ✅ |
| Thêm SP | `GET/POST /products/new` | ✅ |
| Sửa SP | `GET/POST /products/:id/edit` | ✅ |
| Xóa SP | `POST /products/:id/delete` | ✅ |
| API JSON | `/api/products` | ✅ |

---
