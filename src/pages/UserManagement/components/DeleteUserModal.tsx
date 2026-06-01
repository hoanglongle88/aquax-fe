import { Button, Modal, Tag } from "antd";
import { AlertTriangle } from "lucide-react";
import { useMemo } from "react";
import { useDeleteUserMutation } from "@app/core/hooks";
import type { UserManagementItem } from "@app/core/interfaces";

interface DeleteUserModalProps {
  user: UserManagementItem | null;
  open: boolean;
  onClose: () => void;
}

const DeleteUserModal = ({ user, open, onClose }: DeleteUserModalProps) => {
  const deleteUserMutation = useDeleteUserMutation();
  const linkedFarmNames = useMemo(
    () => user?.farms.map((farm) => farm.name) ?? [],
    [user],
  );
  const linkedPondNames = useMemo(
    () => user?.ponds.map((pond) => pond.name) ?? [],
    [user],
  );
  const hasLinkedScope =
    linkedFarmNames.length > 0 || linkedPondNames.length > 0;

  const handleConfirm = () => {
    if (!user) {
      return;
    }

    deleteUserMutation.mutate(user.id, {
      onSuccess: onClose,
    });
  };

  return (
    <Modal
      open={open}
      centered
      footer={null}
      width={420}
      closable={!deleteUserMutation.isPending}
      maskClosable={!deleteUserMutation.isPending}
      onCancel={onClose}
      className="[&_.ant-modal-content]:rounded-lg! [&_.ant-modal-content]:px-8! [&_.ant-modal-content]:py-8! [&_.ant-modal-content]:shadow-[0_10px_30px_rgba(17,24,39,0.16)]!"
      classNames={{
        body: "p-0!",
      }}
    >
      <div className="flex flex-col items-center text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--aquax-color-danger-container)]">
          <AlertTriangle
            aria-hidden="true"
            className="h-6 w-6 text-[var(--aquax-color-danger)]"
            strokeWidth={2.4}
          />
        </div>

        <h2 className="m-0 text-[20px] font-bold leading-tight text-[var(--aquax-color-text-primary)]">
          Xác nhận xóa user?
        </h2>

        <p className="m-0 mt-3 max-w-[320px] text-[14px] leading-5 text-[var(--aquax-color-text-secondary)]">
          User{" "}
          <span className="font-semibold text-[var(--aquax-color-text-primary)]">
            {user?.name || user?.email}
          </span>{" "}
          sẽ bị xóa vĩnh viễn khỏi hệ thống. Hành động này không thể hoàn tác.
        </p>

        {hasLinkedScope ? (
          <div className="mt-5 w-full rounded-md border border-[var(--aquax-color-border-subtle)] bg-[var(--aquax-color-surface)] p-4 text-left">
            <div className="text-[14px] font-bold text-[var(--aquax-color-text-primary)]">
              User này đang có liên kết phạm vi truy cập
            </div>
            <div className="mt-1 text-[13px] text-[var(--aquax-color-text-secondary)]">
              Các liên kết này sẽ bị gỡ khi user bị xóa.
            </div>

            {linkedFarmNames.length > 0 ? (
              <div className="mt-3">
                <div className="text-[13px] font-semibold text-[var(--aquax-color-text-primary)]">
                  Farms
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {linkedFarmNames.map((name) => (
                    <Tag
                      key={name}
                      className="m-0 rounded-md border-[var(--aquax-color-border-subtle)]! bg-white! text-[var(--aquax-color-text-secondary)]!"
                    >
                      {name}
                    </Tag>
                  ))}
                </div>
              </div>
            ) : null}

            {linkedPondNames.length > 0 ? (
              <div className="mt-3">
                <div className="text-[13px] font-semibold text-[var(--aquax-color-text-primary)]">
                  Ponds
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {linkedPondNames.map((name) => (
                    <Tag
                      key={name}
                      className="m-0 rounded-md border-[var(--aquax-color-border-subtle)]! bg-white! text-[var(--aquax-color-text-secondary)]!"
                    >
                      {name}
                    </Tag>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="mt-6 flex w-full flex-col gap-3">
          <Button
            danger
            type="primary"
            size="large"
            block
            loading={deleteUserMutation.isPending}
            onClick={handleConfirm}
            className="h-11! rounded-md! border-[var(--aquax-color-danger)]! bg-[var(--aquax-color-danger)]! text-[15px]! font-bold! shadow-sm!"
          >
            Xóa user
          </Button>
          <Button
            size="large"
            block
            disabled={deleteUserMutation.isPending}
            onClick={onClose}
            className="h-11! rounded-md! border-[var(--aquax-color-border-subtle)]! bg-white! text-[15px]! font-bold! text-[var(--aquax-color-text-secondary)]! shadow-none!"
          >
            Hủy
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteUserModal;
