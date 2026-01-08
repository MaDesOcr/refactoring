import { prisma } from "../prisma.js";
import { ApiError } from "../errors/ApiError.js";
import { isEmail, asInt } from "../utils/validators.js";

/**
 * USERS - Service (logique métier + accès DB)
 */
export const userService = {
  async createUser({ email, name }) {
    if (!email || !isEmail(email)) {
      throw new ApiError(400, "Invalid email");
    }

    const normalizedEmail = email.toLowerCase().trim();

    // unique email (géré aussi par Prisma)
    const exists = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (exists) {
      throw new ApiError(409, "Email already exists");
    }

    const user = await prisma.user.create({
      data: {
        email: normalizedEmail,
        name: name ? String(name).trim() : null,
      },
    });

    return user;
  },

  async listUsers({ search = "" }) {
    const q = String(search || "");

    const users = await prisma.user.findMany({
      where: {
        OR: [
          { email: { contains: q } },
          { name: { contains: q } },
        ],
      },
      select: { id: true, email: true, name: true },
      orderBy: { id: "asc" },
    });

    return { count: users.length, items: users };
  },

  async getUserWithStats(idRaw) {
    const id = asInt(idRaw);
    if (!Number.isFinite(id)) throw new ApiError(400, "Invalid id");

    const user = await prisma.user.findUnique({
      where: { id },
      include: { tasks: true },
    });

    if (!user) throw new ApiError(404, "User not found");

    const done = user.tasks.filter((t) => t.status === "DONE").length;
    const open = user.tasks.length - done;

    return {
      ...user,
      stats: { open, done },
    };
  },

  /**
   * Règle métier:
   * - on ne peut pas supprimer un user avec des tâches DONE
   * - onDelete: SetNull (géré par la relation Prisma)
   */
  async deleteUser(idRaw) {
    const id = asInt(idRaw);
    if (!Number.isFinite(id)) throw new ApiError(400, "Invalid id");

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) throw new ApiError(404, "User not found");

    const hasDoneTasks = await prisma.task.findFirst({
      where: { userId: id, status: "DONE" },
      select: { id: true },
    });

    if (hasDoneTasks) {
      throw new ApiError(409, "Cannot delete user with DONE tasks");
    }

    // Avec onDelete:SetNull, supprimer l'utilisateur met userId à null sur les tâches liées
    await prisma.user.delete({ where: { id } });

    return { ok: true };
  },
};
