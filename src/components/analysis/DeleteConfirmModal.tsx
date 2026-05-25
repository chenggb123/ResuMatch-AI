'use client';

import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';

interface DeleteConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  taskName: string;
  entityType?: 'task' | 'job';
}

export default function DeleteConfirmModal({ open, onClose, onConfirm, taskName, entityType = 'task' }: DeleteConfirmModalProps) {
  const labels = entityType === 'job'
    ? { title: '⚠️ 确认删除岗位', warning: '删除后该岗位、关联的筛选任务、报告及所有简历数据将被永久清除，无法恢复。' }
    : { title: '⚠️ 确认删除任务', warning: '删除后该任务的报告和所有简历数据将被永久清除，无法恢复。' };
  return (
    <Modal open={open} onClose={onClose} title="">
      <div className="flex flex-col gap-4">
        <h3 className="text-lg font-semibold text-[#E24B4A]">{labels.title}</h3>
        <p className="text-sm leading-relaxed text-[#666]">
          确定要删除 <strong>{taskName}</strong> 吗？
        </p>
        <p className="text-sm text-[#E24B4A] font-semibold">
          {labels.warning}
        </p>
        <div className="flex justify-end gap-2 mt-2">
          <Button variant="secondary" onClick={onClose}>
            取消
          </Button>
          <Button variant="danger" onClick={onConfirm}>
            确认删除
          </Button>
        </div>
      </div>
    </Modal>
  );
}
