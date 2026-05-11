# Kế hoạch Triển khai Chi tiết: Story-to-Diagram Workspace

Dựa trên các tài liệu PRD, IA và Backlog trong thư mục `Documents`, kế hoạch này thiết lập lộ trình xây dựng sản phẩm Story-to-Diagram Workspace tuân thủ các tiêu chuẩn kỹ thuật cao nhất.

## 1. Thông tin Dự án
- **Mục tiêu:** Biến User Story thành bộ tài liệu và sơ đồ delivery-ready.
- **Tech Stack:** Next.js, Vanilla CSS, Mermaid.js, AI API (OpenAI/Anthropic).
- **Nguyên tắc cốt lõi:** TDD (Test-Driven Development), YAGNI, DRY, và Premium UI/UX.

## 2. Lộ trình Triển khai (Roadmap)

### Phase 1: Nền tảng & Core Parsing (MVP Foundation)
- Thiết lập dự án Next.js và Design System.
- Xây dựng cơ chế quản lý Workspace và Initiative.
- Phát triển Engine bóc tách User Story (Parser) thành Requirement Model cấu trúc.

### Phase 2: Pipeline & Phân tích (Requirement Analysis)
- Triển khai Pipeline Workflow: Discovery -> Solution Shaping -> Delivery.
- Xây dựng giao diện phân tích, phát hiện Gap và gợi ý câu hỏi làm rõ.
- Hệ thống Source-of-Truth đồng bộ dữ liệu.

### Phase 3: Studio & Xuất bản (Artefact Generation)
- **Document Studio:** Sinh tài liệu Story Breakdown, Spec, Acceptance Criteria.
- **Diagram Studio:** Sinh sơ đồ User Flow, Activity, Sequence (Mermaid.js).
- **Export Center:** Xuất file Markdown, PDF, PNG và Share link.

---

## 3. Tác vụ Triển khai Chi tiết (Bite-sized Tasks)

### Milestone 1: Khởi tạo & Cấu trúc (Foundation)

#### Task 1.1: Khởi tạo Project & Design System
- **Mô tả:** Thiết lập Next.js và hệ thống CSS Variables cho giao diện Premium.
- **Files:** `package.json`, `app/globals.css`, `app/layout.js`.
- **Bước thực hiện:**
    1. Chạy lệnh khởi tạo Next.js.
    2. Cấu hình biến màu HSL, typography (Inter) và utilities cho Glassmorphism.
    3. Kiểm tra hiển thị base layout.

#### Task 1.2: Workspace Dashboard (Epic 1)
- **Mô tả:** Giao diện quản lý danh sách các sáng kiến (Initiatives).
- **Files:** `app/page.js`, `components/WorkspaceCard.js`.
- **Bước thực hiện (TDD):**
    1. Viết test cho `WorkspaceCard` (hiển thị name, status).
    2. Code component với hiệu ứng hover mượt mà.
    3. Mock dữ liệu danh sách để kiểm tra layout Grid.

### Milestone 2: Story Intake & Parser (Epic 2)

#### Task 2.1: Logic Parser cơ bản
- **Mô tả:** Chuyển User Story thô thành đối tượng JSON (Actor, Goal, Rules).
- **Files:** `lib/parser.js`, `tests/parser.test.js`.
- **Bước thực hiện (TDD):**
    1. Viết test case cho format "As a... I want... So that...".
    2. Viết test case cho văn bản tự do.
    3. Triển khai logic bóc tách bằng Regex/String processing (baseline trước khi dùng AI).

#### Task 2.2: Giao diện Intake & Analysis
- **Mô tả:** Màn hình nhập liệu và hiển thị kết quả phân tích sơ bộ.
- **Files:** `app/workspaces/[id]/intake/page.js`.
- **Bước thực hiện:**
    1. Tạo Form nhập liệu với Textarea lớn.
    2. Hiển thị Loading state chuyên nghiệp khi AI đang xử lý.
    3. Hiển thị kết quả bóc tách dưới dạng các thẻ (Cards) có thể chỉnh sửa.

---

## 4. Tiêu chuẩn Chất lượng (Definition of Done)
1. **Code:** Phải có unit test đi kèm cho logic xử lý dữ liệu.
2. **UI/UX:** Phải đảm bảo responsive, micro-animations mượt và đúng bảng màu Design System.
3. **Docs:** Cập nhật README và hướng dẫn sử dụng sau mỗi Milestone.

## 5. Kế hoạch Xác minh (Verification)
- **Automated:** Sử dụng Vitest cho Unit test và Playwright cho E2E.
- **Manual:** Review giao diện trên Safari/Chrome và kiểm tra tính logic của tài liệu sinh ra bởi AI.
