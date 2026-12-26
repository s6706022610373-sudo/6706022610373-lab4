
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Equipment } from "../types";
import {
  borrowRequest,
  returnRequest,
  removeRequest,
} from "../api";
import { USER_ID } from "../user";
import "./EquipmentRow.css";

interface RowProps {
  item: Equipment;
}

export function EquipmentRow({ item }: RowProps) {
  const queryClient = useQueryClient();
  const free = item.status === "available";

  // Mutation สำหรับยืม
  const borrow = useMutation({
    mutationFn: () => borrowRequest(item.id, USER_ID),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["items"] }),
  });

  // Mutation สำหรับคืน
  const giveBack = useMutation({
    mutationFn: () => returnRequest(item.id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["items"] }),
  });

  // Mutation สำหรับลบ
  const remove = useMutation({
    mutationFn: () => removeRequest(item.id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["items"] }),
  });

  const isPending =
    borrow.isPending || giveBack.isPending || remove.isPending;

  const error =
    borrow.error || giveBack.error || remove.error;

  return (
    <li className={free ? "row free" : "row busy"}>
      {item.name} · {free ? "ว่าง" : `${item.borrowedBy ?? "-"} ยืม`}

      {free ? (
        <button
          type="button"
          disabled={isPending}
          onClick={() => borrow.mutate()}
        >
          ยืม
        </button>
      ) : (
        <button
          type="button"
          disabled={isPending}
          onClick={() => giveBack.mutate()}
        >
          คืน
        </button>
      )}

      <button
        type="button"
        disabled={isPending}
        onClick={() => remove.mutate()}
      >
        ลบ
      </button>

      {error && (
        <span role="alert">
          {error instanceof Error ? error.message : "เกิดข้อผิดพลาด"}
        </span>
      )}
    </li>
  );
}
