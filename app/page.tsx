import fs from "node:fs";
import path from "node:path";

const countingSortSource = (() => {
  try {
    const filePath = path.join(process.cwd(), "algorithms", "counting_sort.c");
    return fs.readFileSync(filePath, "utf-8");
  } catch (error) {
    console.error("Không thể đọc file counting_sort.c", error);
    return "/* Không thể tải mã nguồn. Vui lòng đảm bảo file counting_sort.c tồn tại trong thư mục algorithms. */";
  }
})();

function Section({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="card">
      <h2>{title}</h2>
      <div style={{ marginTop: "16px", display: "grid", gap: "16px" }}>{children}</div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main>
      <header className="card" style={{ textAlign: "center" }}>
        <div className="badge">Thuật toán sắp xếp O(n)</div>
        <h1 style={{ fontSize: "3rem", marginTop: "12px" }}>
          Counting Sort trong C với độ phức tạp tuyến tính
        </h1>
        <p style={{ marginTop: "16px", fontSize: "1.1rem" }}>
          Cài đặt counting sort an toàn bộ nhớ, tự động tìm min/max và được thiết kế cho các dãy số
          nguyên. Sẵn sàng sử dụng trong dự án C của bạn với độ phức tạp O(n + k).
        </p>
        <a className="button" href="/counting_sort.c" download>
          Tải xuống mã nguồn C
        </a>
      </header>

      <Section title="Đặc điểm nổi bật">
        <div className="grid">
          <div>
            <h3>Độ phức tạp tuyến tính</h3>
            <p>
              Counting sort đạt được thời gian chạy O(n + k) bằng cách đếm tần suất và tái xây dựng
              dãy đã sắp xếp. Khi miền giá trị k hữu hạn (ví dụ: điểm số, mã màu, ID), thuật toán vận
              hành tuyến tính theo kích thước đầu vào n.
            </p>
          </div>
          <div>
            <h3>An toàn bộ nhớ</h3>
            <p>
              Hàm cung cấp kiểm tra tràn miền và báo lỗi khi không thể cấp phát bộ nhớ, tránh hiện
              tượng overflow khi k quá lớn so với bộ nhớ khả dụng.
            </p>
          </div>
          <div>
            <h3>API thân thiện</h3>
            <p>
              Chỉ cần truyền mảng và kích thước, thuật toán sẽ tự động tìm giá trị nhỏ nhất và lớn
              nhất, giúp đơn giản hoá việc tích hợp.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Mã nguồn C">
        <p>
          Sao chép đoạn mã dưới đây hoặc tải trực tiếp tệp <code>counting_sort.c</code>. Toàn bộ hàm
          được bao bọc trong một file riêng dễ tái sử dụng, kèm sẵn đoạn demo khi biên dịch với macro
          <code>DEMO</code>.
        </p>
        <pre>
          <code>{countingSortSource}</code>
        </pre>
      </Section>

      <Section title="Cách sử dụng">
        <ol style={{ margin: 0, paddingLeft: "20px", color: "var(--muted)", lineHeight: 1.7 }}>
          <li>
            Thêm tệp <code>counting_sort.c</code> và phần khai báo của nó vào dự án C hiện có.
          </li>
          <li>
            Gọi hàm <code>counting_sort</code> với mảng và số phần tử tương ứng.
          </li>
          <li>
            Đảm bảo miền giá trị hữu hạn và không quá lớn so với bộ nhớ để đạt hiệu năng O(n + k).
          </li>
        </ol>
      </Section>

      <Section title="Phân tích độ phức tạp">
        <p>
          Thuật toán counting sort thực hiện ba bước chính: quét mảng đầu vào để tìm min/max
          (O(n)), đếm tần suất (O(n)) và xây dựng lại mảng đã sắp xếp từ bảng đếm (O(n + k)). Với k
          nhỏ hơn hoặc xấp xỉ n, tổng thể đạt O(n). Đây là lựa chọn lý tưởng cho dữ liệu rời rạc có
          miền giá trị hẹp.
        </p>
      </Section>
    </main>
  );
}
