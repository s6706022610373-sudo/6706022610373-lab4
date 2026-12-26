import { useEffect, useState } from "react";
import type { Equipment } from "./types";
import { getItems } from "./api";
import { listAvailable } from "./domain/borrowRules";
import { EquipmentList } from "./components/EquipmentList";

export default function App() {
  // เก็บรายการอุปกรณ์
  const [items, setItems] = useState<Equipment[]>([]);

  // สถานะกำลังโหลด
  const [loading, setLoading] = useState(true);

  // เก็บข้อความผิดพลาด
  const [error, setError] = useState("");

  // ดึงข้อมูลจาก API เมื่อเปิดหน้าเว็บ
  useEffect(() => {
    let cancelled = false;

    getItems()
      .then((data) => {
        if (!cancelled) {
          setItems(data);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "เกิดข้อผิดพลาด"
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // แสดงสถานะกำลังโหลด
  if (loading) {
    return (
      <main>
        <h1>ระบบยืม-คืนอุปกรณ์</h1>
        <p>กำลังโหลด...</p>
      </main>
    );
  }

  // แสดงสถานะผิดพลาด
  if (error) {
    return (
      <main>
        <h1>ระบบยืม-คืนอุปกรณ์</h1>
        <p role="alert">{error}</p>
      </main>
    );
  }

  // แสดงข้อมูลเมื่อโหลดสำเร็จ
  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>

      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {listAvailable(items).length}
      </p>

      <EquipmentList items={items} />
    </main>
  );
}