# Information Architecture & Screen Flow — Story-to-Diagram Workspace

## 1. Mục tiêu IA

Information Architecture của sản phẩm này cần giúp người dùng đi từ một input rất nhỏ là User Story đến một output lớn là bộ tài liệu delivery-ready. Vì vậy, cấu trúc thông tin phải xoay quanh **workflow làm việc** chứ không chỉ xoay quanh từng loại object riêng lẻ.

Nguyên tắc chính:
- Một workspace là nơi chứa toàn bộ context của một initiative.
- User Story là điểm bắt đầu.
- Requirement model là source-of-truth trung gian.
- Documents và diagrams là các artefacts được sinh ra từ source-of-truth.
- Pipeline là lớp điều hướng chính giúp user hiểu “đang ở đâu” và “nên làm gì tiếp theo”.

---

## 2. Sơ đồ IA tổng thể

```mermaid
graph TD
    A[Workspace Home] --> B[Initiative / Workspace]
    B --> C[Story Intake]
    B --> D[Requirement Analysis]
    B --> E[Pipeline Board]
    B --> F[Documents]
    B --> G[Diagrams]
    B --> H[Review & Export]
    B --> I[Templates]
    B --> J[Settings & Members]

    C --> C1[Single Story Input]
    C --> C2[Bulk Story Import]

    D --> D1[Parsed Story View]
    D --> D2[Clarifying Questions]
    D --> D3[Requirement Gaps]
    D --> D4[Source-of-Truth Model]

    E --> E1[Ideation]
    E --> E2[Discovery]
    E --> E3[Solution Shaping]
    E --> E4[Delivery]

    F --> F1[Template Library]
    F --> F2[Generated Documents]
    F --> F3[Document Editor]
    F --> F4[Comments & Approval]

    G --> G1[Diagram Recommendations]
    G --> G2[Generated Diagrams]
    G --> G3[Diagram Canvas]
    G --> G4[Sync Suggestions]

    H --> H1[Package Preview]
    H --> H2[Export Center]
    H --> H3[Share Links]

    I --> I1[Document Templates]
    I --> I2[Pipeline Templates]
    I --> I3[Diagram Presets]

    J --> J1[Roles & Permissions]
    J --> J2[Version History]
    J --> J3[Audit / Activity]
```

---

## 3. Mô hình điều hướng chính

### Navigation cấp 1
Đây là các menu chính ở sidebar hoặc top nav:
- Workspaces
- Story Intake
- Analysis
- Pipeline
- Documents
- Diagrams
- Review & Export
- Templates
- Settings

### Navigation cấp 2
Mỗi menu chính có tab/phân khu riêng:
- Story Intake: Single input, bulk import.
- Analysis: parsed story, clarifying questions, gaps.
- Documents: template library, generated docs, editor.
- Diagrams: recommendations, generated diagrams, canvas.
- Settings: members, permissions, activity, integrations.

### Navigation logic đề xuất
- Navigation chính nên theo **task flow**, không theo technical object model.
- User phải luôn thấy pipeline status ở thanh bên hoặc header.
- Từ bất kỳ artefact nào, user phải quay lại source story và requirement model chỉ bằng 1 click.

---

## 4. Object model trong IA

### A. Workspace
Là container lớn nhất, đại diện cho một initiative hoặc project scope.

**Chứa:**
- Stories
- Requirement model
- Pipeline config
- Documents
- Diagrams
- Reviews
- Versions
- Members

### B. User Story
Đơn vị input chính.

**Thuộc tính chính:**
- Story ID
- Story title
- Raw input
- Status
- Tags/Epic
- Owner

### C. Requirement Model
Là lớp trung gian đã được cấu trúc hóa sau khi parse story.

**Thuộc tính chính:**
- Actor
- Goal
- Trigger
- Preconditions
- Business rules
- Alternate flows
- Exceptions
- Open questions
- Assumptions
- Dependencies

### D. Artefacts
Bao gồm 2 nhóm:
- Documents
- Diagrams

Mỗi artefact cần có:
- Type
- Version
- Status
- Source links
- Last updated
- Approval state

---

## 5. Screen inventory

### 5.1 Workspace List
**Mục đích:** cho người dùng xem và quản lý tất cả workspaces.

**Thành phần chính:**
- Search
- Workspace cards/list
- Create workspace CTA
- Filter theo owner, status, updated date

**Primary actions:**
- Create new workspace
- Open workspace
- Archive workspace

---

### 5.2 Workspace Overview
**Mục đích:** dashboard tổng quan của một initiative.

**Thành phần chính:**
- Workspace header
- Progress summary theo pipeline
- Danh sách stories
- Artefact summary cards
- Open questions summary
- Recent activity

**Primary actions:**
- Add story
- Continue pipeline
- Open latest document
- Open latest diagram
- Export package

---

### 5.3 Story Intake Screen
**Mục đích:** nhập hoặc import User Story.

**Thành phần chính:**
- Text area nhập story
- Upload/import panel
- Story format helper
- Parse CTA
- Story list nếu có nhiều stories

**Primary actions:**
- Parse story
- Save draft
- Import more

---

### 5.4 Requirement Analysis Screen
**Mục đích:** xác nhận và enrich requirement model trước khi generate artefacts.

**Thành phần chính:**
- Parsed story panel
- Clarifying questions panel
- Gap detector panel
- Confidence indicator
- Editable fields cho actor/goal/rules/exceptions

**Primary actions:**
- Edit parsed fields
- Answer questions
- Confirm requirement model
- Move to pipeline

---

### 5.5 Pipeline Board
**Mục đích:** điều hướng toàn bộ hành trình từ ideation đến delivery.

**Thành phần chính:**
- Phase progress bar hoặc kanban-like board
- Checklist theo từng phase
- Artefacts của mỗi phase
- Status badges
- Dependency warning

**Primary actions:**
- Open phase
- Generate artefact
- Change status
- Regenerate item

---

### 5.6 Document Studio
**Mục đích:** tạo, chỉnh sửa, review và approve documents.

**Thành phần chính:**
- Template selector
- AI draft panel
- Final editable panel
- Section list
- Lock/regenerate section controls
- Comments sidebar
- Approval action bar

**Primary actions:**
- Generate document
- Edit document
- Lock section
- Add comment
- Approve
- Export

---

### 5.7 Diagram Studio
**Mục đích:** gợi ý, tạo và chỉnh sửa diagram.

**Thành phần chính:**
- Diagram type recommendation panel
- Diagram variants gallery
- Canvas editor
- Properties panel
- Source mapping panel
- Sync suggestion alerts

**Primary actions:**
- Generate diagram
- Edit node/edge
- Annotate
- Accept sync suggestion
- Export

---

### 5.8 Review & Export Screen
**Mục đích:** gom toàn bộ artefacts cuối để review và chia sẻ.

**Thành phần chính:**
- Package contents list
- Status and approval check
- Export format options
- Shareable link settings
- Final warnings (missing approval / unanswered questions)

**Primary actions:**
- Export package
- Share link
- Return to incomplete artefact

---

### 5.9 Template Management
**Mục đích:** quản lý template cho document, pipeline và diagram preset.

**Thành phần chính:**
- Template library tabs
- Template cards/list
- Create new template CTA
- Preview panel
- Duplicate/edit/delete actions

**Primary actions:**
- Create template
- Edit template
- Duplicate template
- Assign as default

---

### 5.10 Settings & Members
**Mục đích:** quản lý quyền, member và cấu hình workspace.

**Thành phần chính:**
- Member list
- Role assignment
- Activity log
- Version history
- Integration settings

**Primary actions:**
- Invite member
- Change role
- Review activity
- Restore version

---

## 6. Screen flow chính

### Flow 1 — Từ User Story đến Document đầu tiên

```mermaid
flowchart LR
    A[Workspace Overview] --> B[Story Intake]
    B --> C[Parse Story]
    C --> D[Requirement Analysis]
    D --> E[Select Pipeline]
    E --> F[Pipeline Board]
    F --> G[Open Document Studio]
    G --> H[Generate Document]
    H --> I[Edit & Approve]
```

**Ý nghĩa:** đây là flow quan trọng nhất cho activation của sản phẩm. Người dùng phải đi rất nhanh từ input đầu tiên tới một document usable.

---

### Flow 2 — Từ User Story đến Diagram đầu tiên

```mermaid
flowchart LR
    A[Workspace Overview] --> B[Story Intake]
    B --> C[Requirement Analysis]
    C --> D[Pipeline Board]
    D --> E[Open Diagram Studio]
    E --> F[Recommend Diagram Types]
    F --> G[Generate Diagram]
    G --> H[Edit on Canvas]
    H --> I[Approve / Export]
```

**Ý nghĩa:** flow này cần tối ưu cho cảm giác “wow” nhưng vẫn đáng tin. Diagram đầu tiên phải đủ đúng để user muốn chỉnh tiếp thay vì bỏ tool.

---

### Flow 3 — Review & Export package cuối

```mermaid
flowchart LR
    A[Pipeline Board] --> B[Documents Approved]
    A --> C[Diagrams Approved]
    B --> D[Review & Export]
    C --> D
    D --> E[Package Validation]
    E --> F[Export PDF/Markdown/PNG/Mermaid]
    E --> G[Share Link]
```

**Ý nghĩa:** đây là flow chốt giá trị cho PO/BA vì output cuối phải usable cho stakeholder review hoặc team handoff.

---

## 7. Alternative flows

### Alternative Flow A — Story chưa đủ rõ
1. User nhập story.
2. Hệ thống parse nhưng confidence thấp.
3. Requirement Analysis hiển thị nhiều clarifying questions.
4. User trả lời một phần, đánh dấu phần còn lại là pending.
5. Hệ thống vẫn cho generate nhưng gắn warning vào document/diagram.

### Alternative Flow B — User muốn chỉnh tay trước khi generate
1. User nhập story.
2. Hệ thống parse ra requirement model.
3. User chỉnh actor, business rules, exception cases.
4. Sau khi confirm, mới generate documents/diagrams.

### Alternative Flow C — User regenerate sau khi đã approve một phần
1. User thay đổi story hoặc business rule.
2. Hệ thống cảnh báo artefacts affected.
3. User chọn regenerate document section hoặc diagram liên quan.
4. Locked sections vẫn giữ nguyên.
5. Tạo version mới sau khi user confirm.

---

## 8. UX hierarchy đề xuất theo từng màn hình

### Workspace Overview
- Ưu tiên 1: tiến độ pipeline.
- Ưu tiên 2: stories cần xử lý.
- Ưu tiên 3: artefacts gần đây.
- Ưu tiên 4: open questions và activity.

### Requirement Analysis
- Ưu tiên 1: parsed fields.
- Ưu tiên 2: missing information.
- Ưu tiên 3: clarifying questions.
- Ưu tiên 4: confidence và assumptions.

### Document Studio
- Ưu tiên 1: nội dung tài liệu.
- Ưu tiên 2: section controls.
- Ưu tiên 3: comments.
- Ưu tiên 4: metadata/version.

### Diagram Studio
- Ưu tiên 1: canvas.
- Ưu tiên 2: diagram purpose/type.
- Ưu tiên 3: source mapping.
- Ưu tiên 4: properties/export.

---

## 9. Thiết kế navigation được khuyến nghị

### Sidebar trái
- Workspace switcher
- Overview
- Story Intake
- Analysis
- Pipeline
- Documents
- Diagrams
- Review & Export
- Templates
- Settings

### Header trên cùng
- Workspace title
- Current story selector
- Phase status
- Search
- Notifications
- User menu

### Context panel bên phải
Tùy màn hình mà panel phải sẽ hiển thị:
- Open questions
- Source mapping
- Comments
- Version info
- Approval status

Điều này giúp người dùng không phải chuyển trang liên tục để đối chiếu context.

---

## 10. Information design rules

- Mọi artefact phải luôn hiển thị “derived from story nào”.
- Mọi thay đổi downstream phải có dấu hiệu impacted clearly.
- Mọi màn hình quan trọng phải có CTA chính duy nhất, ví dụ Parse Story, Confirm Model, Generate Document, Generate Diagram, Export Package.
- Không nên để document và diagram sống như hai module độc lập hoàn toàn; phải có jump links và sync alerts qua lại.
- Trạng thái pipeline luôn hiển thị persistent để user không mất định hướng.

---

## 11. Screen flow ưu tiên cho MVP

### MVP screens bắt buộc
- Workspace List
- Workspace Overview
- Story Intake
- Requirement Analysis
- Pipeline Board
- Document Studio
- Diagram Studio
- Review & Export

### MVP screens có thể giản lược
- Template Management chỉ cần bản đơn giản.
- Settings & Members chỉ cần role cơ bản.
- Activity log chỉ cần timeline nhẹ.

---

## 12. Đề xuất cấu trúc release theo screen

### Release 1
- Workspace Overview
- Story Intake
- Requirement Analysis
- Pipeline Board
- Document Studio bản đầu
- Diagram Studio bản đầu
- Review & Export cơ bản

### Release 2
- Template Management nâng cao
- Version compare nâng cao
- Collaboration/comments hoàn chỉnh
- Shareable link controls

### Release 3
- Multi-story map
- Reusable requirement knowledge
- Integrations với Jira/Confluence/Notion
- Team workflow nâng cao

---

## 13. Khuyến nghị UX chiến lược

Sản phẩm này không nên thiết kế như một chatbot với một ô chat duy nhất, vì người dùng PO/BA cần cảm giác kiểm soát, cấu trúc và traceability. IA tốt nhất là kết hợp **wizard flow ở giai đoạn đầu** và **studio/workbench experience ở giai đoạn refine**, tức là lúc mới vào thì được dẫn dắt, còn khi đã có artefacts thì được thao tác như một công cụ chuyên nghiệp.

Ngoài ra, nên xem Requirement Analysis screen là “màn hình bản lề” quan trọng nhất. Nếu màn hình này tốt, chất lượng document và diagram downstream sẽ tốt hơn đáng kể, đồng thời tăng niềm tin của người dùng vào toàn bộ hệ thống.
