import type { Equipment } from "./types";

// ดึงรายการอุปกรณ์ทั้งหมดจาก Server
export async function getItems(): Promise<Equipment[]> {
  const res = await fetch("/api/items");

  // ตรวจสอบว่าคำขอสำเร็จหรือไม่
  if (!res.ok) {
    throw new Error(`โหลดไม่สำเร็จ (${res.status})`);
  }

  return res.json();
}