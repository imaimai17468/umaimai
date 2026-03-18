import { revalidatePath } from "next/cache";
import {
  type UpdateUser,
  type UserWithEmail,
  UserWithEmailSchema,
} from "@/entities/user";
import { getSession } from "@/lib/auth/session";

export const fetchCurrentUser = async (): Promise<UserWithEmail | null> => {
  const session = await getSession();

  if (!session?.user) {
    return null;
  }

  const authUser = session.user;

  const rawUser = {
    id: authUser.id,
    name: authUser.name,
    avatarUrl: authUser.image,
    createdAt: authUser.createdAt.toISOString(),
    updatedAt: authUser.updatedAt.toISOString(),
    email: authUser.email,
  };

  return UserWithEmailSchema.parse(rawUser);
};

export const updateUser = async (
  _userId: string,
  _data: UpdateUser
): Promise<{ success: boolean; error?: string }> => {
  try {
    // TODO: セッションストレージへの保存に置き換え
    revalidatePath("/profile");
    return { success: true };
  } catch (_error) {
    return { success: false, error: "Failed to update profile" };
  }
};

export const updateUserAvatar = async (
  _userId: string,
  _file: File
): Promise<{ success: boolean; error?: string; avatarUrl?: string }> => {
  try {
    // TODO: セッションストレージへの保存に置き換え
    revalidatePath("/profile");
    return { success: true };
  } catch (_error) {
    return { success: false, error: "Failed to upload avatar" };
  }
};
