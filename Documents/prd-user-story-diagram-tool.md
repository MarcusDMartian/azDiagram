# PRD — Nền tảng tự động tạo document và diagram từ User Story

## 1. Thông tin tài liệu
- Tên sản phẩm: Story-to-Diagram Workspace
- Loại sản phẩm: SaaS/Web app cho Product Owner, Business Analyst, Product Manager và team delivery
- Phiên bản PRD: v1.0
- Trạng thái: Draft for product alignment

## 2. Bối cảnh và bài toán
Trong nhiều đội sản phẩm, một User Story thường chỉ là điểm khởi đầu nhưng để đưa được yêu cầu đến delivery, team vẫn phải tạo thêm hàng loạt đầu ra như BRD, FRD, acceptance criteria, process flow, sequence diagram, activity diagram, state diagram, wireflow hoặc tài liệu handoff. Quá trình này đang bị phân mảnh giữa nhiều công cụ như ticketing, docs, whiteboard và diagram tools, dẫn tới việc lặp lại thao tác, lệch thông tin giữa document và diagram, và mất nhiều thời gian chỉnh sửa thủ công.

Người dùng mục tiêu là Product Owner hoặc Business Analyst muốn đi từ một User Story ban đầu tới bộ tài liệu hoàn chỉnh đủ để align stakeholder, refine backlog và handoff cho design/dev/QA. Họ cần một công cụ có thể hiểu ngữ cảnh nghiệp vụ, tự sinh document và diagram theo từng giai đoạn, nhưng vẫn cho phép con người can thiệp để tailoring đầu ra trước khi phát hành.

## 3. Tầm nhìn sản phẩm
Xây dựng một workspace nơi người dùng nhập một User Story hoặc tập User Stories, sau đó hệ thống hướng dẫn họ đi theo pipeline chuẩn từ ideation đến delivery documentation, đồng thời tự động sinh và đồng bộ hóa document cùng diagram ở từng bước.

Sản phẩm không chỉ “vẽ diagram bằng AI”, mà là một hệ điều hành tài liệu nghiệp vụ giúp biến User Story thành knowledge asset có cấu trúc, dễ review, dễ chỉnh sửa và đủ tin cậy để sử dụng trong delivery.

## 4. Mục tiêu
### Mục tiêu kinh doanh
- Giảm thời gian chuẩn bị tài liệu phân tích nghiệp vụ và handoff.
- Tăng tốc độ từ backlog refinement tới ready for development.
- Tạo khác biệt bằng trải nghiệm end-to-end thay vì chỉ là một AI diagram generator.

### Mục tiêu người dùng
- Từ 1 User Story, tạo ra bộ output có thể dùng ngay để phân tích và truyền đạt.
- Dễ chỉnh sửa, dễ review, dễ export và dễ chia sẻ với stakeholder.
- Giảm việc phải copy-paste nội dung qua nhiều tool khác nhau.

### Non-goals giai đoạn đầu
- Không thay thế hoàn toàn vai trò BA/PO trong việc xác nhận nghiệp vụ.
- Không hỗ trợ mọi loại diagram chuyên sâu của enterprise architecture ở v1.
- Không xử lý workflow triển khai code hoặc CI/CD.

## 5. Người dùng mục tiêu
### Primary users
- Product Owner trong các team agile.
- Business Analyst phụ trách discovery, refinement, handoff.
- Product Manager cần nhanh chóng chuyển requirement thành artefacts làm việc.

### Secondary users
- Designer cần hiểu flow nghiệp vụ và use cases.
- Developers/QA cần tài liệu rõ ràng, nhất quán để implementation và test design.
- Stakeholders cần xem bản tóm tắt logic nghiệp vụ qua tài liệu và diagram.

## 6. Vấn đề hiện tại
- Một User Story thường không đủ chi tiết để delivery team cùng hiểu theo một cách.
- Việc viết documents và vẽ diagrams là hai luồng tách biệt, dễ lệch nội dung.
- Template tài liệu giữa các công ty hoặc team rất khác nhau, nên người dùng cần tùy biến cao.
- Các diagram tools hiện tại mạnh về thao tác tay nhưng yếu ở bước hiểu requirement nghiệp vụ.
- Công cụ AI hiện tại có thể sinh văn bản hoặc sơ đồ rời rạc, nhưng chưa quản lý pipeline và version của toàn bộ artefacts.

## 7. Giá trị cốt lõi
1. One input, many outputs: bắt đầu từ User Story và sinh ra nhiều artefacts liên kết với nhau.
2. Pipeline-driven: output thay đổi theo từng phase, không tạo tài liệu một cách ngẫu nhiên.
3. Human-in-the-loop: AI gợi ý nhanh, người dùng chỉnh sửa và phê duyệt trước khi publish.
4. Sync by design: document và diagram cùng dùng chung source-of-truth, nên cập nhật đồng bộ.
5. Tailorable standardization: vừa chuẩn hóa, vừa cho phép từng team custom template riêng.

## 8. Phạm vi sản phẩm
### In-scope cho MVP
- Nhập User Story thủ công hoặc paste từ backlog tool.
- Phân tích User Story thành cấu trúc chuẩn: actor, goal, business rules, assumptions, gaps, dependencies.
- Pipeline workflow từ ideation đến delivery document.
- Tự động sinh document theo template.
- Tự động sinh diagram theo template và theo phase.
- Cho phép người dùng edit document/diagram trước khi approve.
- Export ra các định dạng phổ biến như Markdown, PDF, PNG, Mermaid/PlantUML (tuỳ loại output).
- Quản lý version theo từng lần refine User Story.

### Out-of-scope cho MVP
- Real-time multi-player whiteboarding phức tạp.
- Full project management như Jira/ClickUp replacement.
- Tự động generate UI hi-fidelity design.
- Deep enterprise governance workflow như approval chain nhiều cấp, audit tiêu chuẩn ngân hàng.

## 9. Giả định cốt lõi
- User Story là input phổ biến và đủ quen thuộc với PO/BA.
- Người dùng chấp nhận output do AI khởi tạo nếu họ có quyền sửa và kiểm soát template.
- Giá trị lớn nhất không nằm ở “diagram đẹp”, mà ở tốc độ tạo ra artefacts usable cho review và handoff.
- Team muốn một flow có cấu trúc hơn là chatbot thuần văn bản.

## 10. Luồng sản phẩm tổng thể
1. User nhập một User Story, epic hoặc danh sách stories.
2. Hệ thống parse nội dung, nhận diện actor, goal, event, business rules, edge cases và những khoảng trống cần hỏi thêm.
3. User chọn hoặc được gợi ý pipeline phù hợp: discovery, refinement, delivery.
4. Ở từng phase, hệ thống sinh document nháp và diagram nháp tương ứng.
5. User review, chỉnh sửa, thêm business context, đánh dấu approved.
6. Hệ thống cập nhật source-of-truth, đồng bộ lại các artefacts liên quan.
7. User export bộ tài liệu cuối hoặc chia sẻ link cho stakeholder/team.

## 11. Main features

### Feature 1 — Pipeline workflow
#### Mô tả
Đây là xương sống của sản phẩm. Thay vì chỉ nhập User Story rồi sinh đầu ra một lần, hệ thống dẫn người dùng đi qua các giai đoạn có mục đích rõ ràng từ ideation đến delivery.

#### Các phase đề xuất
- Ideation: capture problem, user goal, hypothesis, draft stories.
- Discovery/Clarification: bóc tách actor, business rule, assumptions, data objects, edge cases, unanswered questions.
- Solution shaping: xác định happy path, alternate flow, validation logic, dependency, non-functional notes.
- Delivery documentation: tạo package cuối gồm specs, acceptance criteria, flows, diagrams và handoff assets.

#### Khả năng chính
- Tạo pipeline template theo loại initiative: feature mới, enhancement, process change, integration.
- Hiển thị checklist bắt buộc theo từng phase.
- Tự động đề xuất artefacts nên tạo ở từng phase.
- Track trạng thái từng artefact: draft, in review, approved, exported.
- Re-run AI generation cho một step mà không phá vỡ toàn bộ phần còn lại.
- Version timeline để so sánh trước/sau mỗi lần refine.

#### Giá trị người dùng
Pipeline giúp PO/BA không bị “blank page problem”, đồng thời đảm bảo tài liệu và sơ đồ sinh ra phù hợp với độ chín của requirement ở từng giai đoạn.

### Feature 2 — Công cụ document tự động
#### Mô tả
Công cụ này sinh ra nhiều loại tài liệu từ User Story và thông tin đã được enrich trong pipeline. Điểm khác biệt là template không cố định mà có thể được tùy biến theo từng tổ chức hoặc từng loại initiative.

#### Loại documents hỗ trợ ở MVP
- User Story Breakdown.
- Functional Spec / Solution Note.
- Acceptance Criteria document.
- Business Rule summary.
- Edge case / Exception list.
- Delivery handoff document.
- Meeting-ready summary cho stakeholder review.

#### Khả năng chính
- Template library: chọn mẫu có sẵn cho BA/PO/Product team.
- Template builder: user thêm/xóa section, đổi tên mục, sắp xếp thứ tự, định nghĩa field bắt buộc.
- AI writing theo phase: ví dụ discovery thì nhấn mạnh assumptions/questions; delivery thì nhấn mạnh flows, acceptance criteria, validations.
- Structured generation: output theo schema thay vì chỉ text tự do.
- Highlight uncertainty: đánh dấu những chỗ thiếu dữ liệu hoặc có risk cần xác nhận.
- Side-by-side editing: AI draft ở bên trái, user chỉnh bản cuối ở bên phải.
- Sync update: khi User Story hoặc business rule thay đổi, hệ thống gợi ý phần document cần refresh.
- Export: Markdown, DOCX/PDF, shareable link.

#### Quy tắc thiết kế
- Document phải đọc được như tài liệu chuyên nghiệp, không giống chatbot answer.
- Phải giữ được traceability từ đoạn tài liệu quay lại nguồn User Story hoặc assumption liên quan.
- User có thể khóa section đã approved để tránh AI overwrite không mong muốn.

### Feature 3 — Công cụ vẽ diagram tự động
#### Mô tả
Công cụ này tự động chọn loại diagram phù hợp dựa trên User Story, phase trong pipeline và mục tiêu truyền đạt. Không chỉ “vẽ cho có”, mà phải giải thích tại sao sơ đồ đó phù hợp.

#### Loại diagrams ưu tiên ở MVP
- User flow.
- Activity diagram.
- Sequence diagram.
- State diagram.
- Swimlane process flow.
- Entity/Data relationship overview mức nhẹ cho BA.
- Decision flow cho business rule phức tạp.

#### Khả năng chính
- Suggest-best-diagram: hệ thống gợi ý loại diagram nên dùng cho từng story hoặc từng phase.
- Auto-generate diagram từ parsed structure của User Story và document context.
- Diagram variants: cùng một input nhưng tạo nhiều góc nhìn, ví dụ business flow và system interaction flow.
- Text-to-diagram và doc-to-diagram sync.
- In-canvas editing: sửa node, label, path, actor, annotation.
- Regenerate selected part thay vì redraw toàn bộ.
- Explainability: hiển thị rationale “diagram này thể hiện actor, trigger, system response, exception”.
- Export sang PNG, SVG, Mermaid hoặc PlantUML để team kỹ thuật tái sử dụng.

#### Nguyên tắc chất lượng diagram
- Diagram phải ưu tiên rõ logic hơn là trang trí.
- Labels phải dùng ngôn ngữ nghiệp vụ dễ hiểu.
- Hỗ trợ thể hiện happy path, alternate flow và exception.
- Khi thông tin còn mơ hồ, diagram phải flag phần giả định thay vì tự bịa đầy đủ luồng.

## 12. Tính năng bổ trợ nên có
- AI clarifying questions: hỏi ngược khi User Story thiếu thông tin.
- Requirement gap detector: phát hiện thiếu actor, missing validation, ambiguous step.
- Source panel: hiển thị đoạn nào trong document/diagram được suy ra từ input nào.
- Asset map: xem quan hệ giữa User Story, business rules, documents, diagrams.
- Approval workflow nhẹ: review comments, resolve comments, approved by.
- Search và reuse artefacts từ story cũ.

## 13. Trải nghiệm người dùng cốt lõi
### Use case chính
“Là một Product Owner, tôi muốn paste một User Story vào hệ thống để nhận được bộ tài liệu và diagram sơ bộ, sau đó tôi có thể refine nhanh và export cho team delivery.”

### User journey đề xuất
1. Tạo workspace hoặc chọn initiative.
2. Paste User Story.
3. Hệ thống parse và hiển thị summary + các câu hỏi làm rõ.
4. User chọn pipeline template.
5. Hệ thống sinh artefacts theo từng phase.
6. User review document và diagram trong cùng workspace.
7. User approve và export package cuối.

### UX principles
- One workspace, multiple artefacts.
- Chỉnh sửa dễ hơn tạo mới.
- Luôn hiển thị confidence, assumption và missing info.
- Không buộc user phải hiểu ký pháp diagram quá sâu mới dùng được.

## 14. Functional requirements
### A. Input & Parsing
- Hệ thống phải cho phép nhập 1 hoặc nhiều User Stories.
- Hệ thống phải parse được cấu trúc “As a / I want / So that” và cả story viết tự do.
- Hệ thống phải nhận diện actor, goal, trigger, output, business rule candidates, dependencies.
- Hệ thống phải phát hiện ambiguity và sinh câu hỏi làm rõ.

### B. Pipeline Engine
- Hệ thống phải hỗ trợ nhiều pipeline templates.
- Hệ thống phải map mỗi phase với artefacts tương ứng.
- Hệ thống phải lưu trạng thái từng phase và từng artefact.
- Hệ thống phải hỗ trợ regenerate theo phase hoặc theo artefact.

### C. Document Generator
- Hệ thống phải có thư viện template mặc định.
- Hệ thống phải cho phép tạo template tuỳ chỉnh.
- Hệ thống phải sinh tài liệu theo structured sections.
- Hệ thống phải cho phép edit thủ công trước khi approve.
- Hệ thống phải highlight phần thay đổi khi regenerate.

### D. Diagram Generator
- Hệ thống phải gợi ý diagram type phù hợp.
- Hệ thống phải sinh diagram từ dữ liệu đã parse và context từ document.
- Hệ thống phải cho phép sửa trực tiếp trên canvas.
- Hệ thống phải đồng bộ lại diagram khi source-of-truth thay đổi, có xác nhận từ user.
- Hệ thống phải export được ít nhất PNG và Mermaid/PlantUML.

### E. Governance & Versioning
- Hệ thống phải lưu version theo mốc chỉnh sửa.
- Hệ thống phải cho phép compare version.
- Hệ thống phải hỗ trợ comment/review cơ bản.
- Hệ thống phải phân biệt trạng thái draft, reviewed, approved.

## 15. Non-functional requirements
- Thời gian tạo draft đầu tiên dưới 10 giây cho 1 User Story đơn.
- Regenerate một artefact riêng lẻ dưới 5 giây trong điều kiện bình thường.
- Hỗ trợ tiếng Anh ở MVP; kiến trúc sẵn sàng cho đa ngôn ngữ.
- Bảo mật workspace theo tenant/user role.
- Có audit log cho thay đổi lớn của artefacts.
- Khả dụng trên trình duyệt desktop; tablet support là nice-to-have.

## 16. Dữ liệu và source-of-truth
### Core objects
- Workspace
- Initiative / Epic
- User Story
- Parsed Requirement Object
- Pipeline Template
- Phase
- Document Template
- Document Instance
- Diagram Template
- Diagram Instance
- Review Comment
- Version Snapshot

### Nguyên tắc dữ liệu
User Story và Parsed Requirement Object là nguồn đầu vào cốt lõi. Document và diagram nên được sinh ra từ cùng một requirement model để tránh inconsistency giữa text và visuals.

## 17. Đề xuất kiến trúc logic
1. Input layer: nhập story, import ticket.
2. Parsing/structuring layer: chuẩn hóa story thành requirement model.
3. Reasoning layer: xác định gaps, questions, recommended artefacts.
4. Generation layer: document generation + diagram generation.
5. Editing layer: editor cho docs và canvas cho diagrams.
6. Sync/version layer: diff, update propagation, compare versions.
7. Export/share layer: file package và link share.

## 18. Success metrics
### Product metrics
- Time to first usable artefact.
- Time từ input story tới export package.
- Tỷ lệ artefacts được user approve mà không cần tạo lại từ đầu.
- Số lượng documents/diagrams được export mỗi workspace.
- Weekly active teams sử dụng pipeline end-to-end.

### Quality metrics
- Tỷ lệ user chỉnh sửa sâu sau khi AI generate.
- Tỷ lệ regenerate do output sai/nghèo thông tin.
- Mức độ consistency giữa document và diagram.
- User satisfaction score cho readability và usefulness của output.

### Business metrics
- Activation rate sau lần import User Story đầu tiên.
- Conversion từ trial sang paid.
- Retention theo số workspace active mỗi tháng.

## 19. Rủi ro và cách giảm thiểu
| Rủi ro | Tác động | Giảm thiểu |
|---|---|---|
| AI hiểu sai User Story mơ hồ | Output sai logic | Hỏi làm rõ, hiển thị confidence, highlight assumptions |
| Document và diagram lệch nhau | Mất niềm tin người dùng | Dùng chung requirement model và sync diff |
| Template quá cứng hoặc quá phức tạp | Người dùng bỏ cuộc | Cung cấp preset tốt trước, custom sau |
| Diagram quá kỹ thuật với BA/PO | Giảm adoption | Ưu tiên business-friendly notation ở mặc định |
| Regenerate làm mất chỉnh sửa tay | Frustration cao | Lock section, selective regenerate, version compare |

## 20. MVP proposal
### MVP should include
- Nhập User Story thủ công.
- Parse + clarifying questions.
- 1 pipeline chuẩn: Discovery → Solution Shaping → Delivery.
- 3 loại document chính: Story Breakdown, Functional Spec, Acceptance Criteria.
- 3 loại diagram chính: User Flow, Activity Diagram, Sequence Diagram.
- Editor cơ bản cho document và diagram.
- Version history đơn giản.
- Export Markdown/PDF + PNG/Mermaid.

### Phase 2
- Template builder nâng cao.
- Multi-story synthesis.
- Approval workflow và comments tốt hơn.
- Reuse knowledge từ project trước.
- Integration với Jira, Confluence, Notion.

### Phase 3
- Domain-aware generation theo ngành.
- Suggest test cases, NFRs, data contract notes.
- Team collaboration real-time.
- Governance, analytics và enterprise controls.

## 21. Định hướng cạnh tranh
Sản phẩm nên được định vị không phải là một “AI writing tool” hay “diagram tool” đơn lẻ, mà là “requirement orchestration workspace” cho PO/BA. Sự khác biệt lớn nhất là kết nối được ba lớp giá trị trong cùng một flow: phân tích requirement, tạo document, và tạo diagram có đồng bộ.

## 22. Open questions
- MVP nên hỗ trợ nhập một story hay cả epic/story map ngay từ đầu?
- Diagram notation mặc định nên theo business-friendly visual hay UML-lite?
- Mức custom template nào là đủ để tạo value mà không làm UX quá nặng?
- Có nên ưu tiên export sang Confluence/Jira trước PDF/DOCX không?
- Approval workflow có cần ở MVP hay chỉ cần version + comment?

## 23. Đề xuất màn hình chính
- Dashboard/Workspace list.
- Story intake screen.
- Requirement analysis screen.
- Pipeline board theo phase.
- Document studio.
- Diagram studio.
- Review & export package screen.
- Template management screen.

## 24. Đề xuất thông điệp sản phẩm
- Turn one User Story into delivery-ready documents and diagrams.
- From idea to handoff, in one structured workflow.
- AI-generated first draft, analyst-approved final output.

## 25. Khuyến nghị triển khai sản phẩm
Để tăng cơ hội adoption, v1 nên tối ưu cho một khoảnh khắc giá trị rất rõ: từ một User Story tạo ra package đủ tốt để chạy buổi refinement hoặc handoff với team. Nếu cố ôm quá nhiều loại artefact hoặc quá nhiều kiểu diagram từ đầu, sản phẩm sẽ dễ bị rộng mà không sắc.

Ngoài ra, nên xem pipeline workflow là “sản phẩm lõi”, còn document generator và diagram generator là hai capability bám theo pipeline. Cách tiếp cận này giúp trải nghiệm khác biệt hơn so với các công cụ AI point-solution đang có trên thị trường.
