
import { useQuery } from "@tanstack/react-query";
import { getItems } from "./api";
import { listAvailable } from "./domain/borrowRules";
import { EquipmentList } from "./components/EquipmentList";
import { AddForm } from "./components/AddForm";

export default function App() {
  const {
    data: items,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["items"],
    queryFn: getItems,
  });

  if (isLoading) {
    return (
      <main>
        <h1>ระบบยืม-คืนอุปกรณ์</h1>
        <p>กำลังโหลด...</p>
      </main>
    );
  }

  if (isError) {
    return (
      <main>
        <h1>ระบบยืม-คืนอุปกรณ์</h1>
        <p role="alert">
          {error instanceof Error
            ? error.message
            : "เกิดข้อผิดพลาด"}
        </p>
      </main>
    );
  }

  const equipment = items ?? [];

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>

      <p>
        มีอุปกรณ์ {equipment.length} รายการ · ว่าง{" "}
        {listAvailable(equipment).length}
      </p>

      <EquipmentList items={equipment} />

      <AddForm />
    </main>
  );
}
