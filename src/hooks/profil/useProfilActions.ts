import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useVisibleModal } from "../shared/useVisibleModal";
import { TUpdateData, useUpdate } from "./useUpdateProfil";
import { useSnackBarProfil } from "./useSnackBarProfil";
import { AuthContext } from "../../contexts/AuthContext";
import { useDelete } from "./useDeleteAccount";

export const useProfilActions = () => {
  const { user, updateUser, logout } = useContext(AuthContext);
  const queryClient = useQueryClient();
  const {
    isVisible: isModalVisible,
    open: openModal,
    close: closeModal,
  } = useVisibleModal();
  const { mutate: mutateUpdate } = useUpdate();
  const { mutate: mutateDelete } = useDelete();
  const { showSuccess, showUpdateError, showDeleteError } = useSnackBarProfil();

  const onUpdate = (data: Omit<TUpdateData, "id">) => {
    if (!user?.id) return;
    mutateUpdate(
      { ...data, id: user.id },
      {
        onSuccess: () => {
          updateUser(data);
          showSuccess();
        },
        onError: error => showUpdateError(error.message),
      },
    );
  };

  const onConfirmDelete = () => {
    if (!user?.id) return;
    mutateDelete(
      { id: user.id },
      {
        onSuccess: () => {
          queryClient.removeQueries({ queryKey: ["menu", user?.id] });
          queryClient.removeQueries({ queryKey: ["menu-generated-at", user?.id] });
          logout();
        },
        onError: error => {
          closeModal();
          showDeleteError(error.message);
        },
      },
    );
  };

  return {
    user,
    isModalVisible,
    openModal,
    closeModal,
    onUpdate,
    onConfirmDelete,
  };
};
