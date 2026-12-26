import { useQuery } from "@tanstack/react-query";
import { getItems } from "./api";
import { listAvailable } from "./domain/borrowRules";
import { EquipmentList } from "./components/EquipmentList";

export default function App() {
  // ดึงข้อมูลจาก Server ด้วย React Query
  const {
    data: items,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["items"],
    queryFn: getItems,
  });

  // สถานะกำลังโหลด
  if (isLoading) {
    return (
      <main>
        <h1>ระบบยืม-คืนอุปกรณ์</h1>
        <p>กำลังโหลด...</p>
      </main>
    );
  }

  // สถานะผิดพลาด
  if (isError) {
    return (
      <main>
        <h1>ระบบยืม-คืนอุปกรณ์</h1>
        <p role="alert">
          {error instanceof Error ? error.message : "เกิดข้อผิดพลาด"}
        </p>
      </main>
    );
  }

  // แสดงข้อมูลอุปกรณ์
  const equipment = items ?? [];

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>

      <p>
        มีอุปกรณ์ {equipment.length} รายการ · ว่าง{" "}
        {listAvailable(equipment).length}
      </p>

      <EquipmentList items={equipment} />
    </main>
  );
}