
import type { Equipment } from "./types";

// ตรวจสอบผลตอบกลับจาก Server
async function checkResponse(res: Response): Promise<void> {
  if (!res.ok) {
    let message = `คำขอไม่สำเร็จ (${res.status})`;

    try {
      const data: { message?: string } = await res.json();
      if (data.message) {
        message = data.message;
      }
    } catch {
      // ใช้ข้อความเริ่มต้น หาก Server ไม่ได้ส่ง JSON กลับมา
    }

    throw new Error(message);
  }
}

// ดึงรายการอุปกรณ์ทั้งหมด
export async function getItems(): Promise<Equipment[]> {
  const res = await fetch("/api/items");

  await checkResponse(res);

  return res.json();
}

// เพิ่มอุปกรณ์
export async function addRequest(name: string): Promise<Equipment> {
  const res = await fetch("/api/items", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });

  await checkResponse(res);

  return res.json();
}

// ยืมอุปกรณ์
export async function borrowRequest(
  id: number,
  userId: string,
): Promise<void> {
  const res = await fetch(`/api/items/${id}/borrow`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userId }),
  });

  await checkResponse(res);
}

// คืนอุปกรณ์
export async function returnRequest(id: number): Promise<void> {
  const res = await fetch(`/api/items/${id}/return`, {
    method: "POST",
  });

  await checkResponse(res);
}

// ลบอุปกรณ์
export async function removeRequest(id: number): Promise<void> {
  const res = await fetch(`/api/items/${id}`, {
    method: "DELETE",
  });

  await checkResponse(res);
}
