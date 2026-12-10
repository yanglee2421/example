import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => {
  return {
    userTable: {
      posts: r.many.postTable({
        from: r.userTable.id,
        to: r.postTable.authorId,
      }),
      profile: r.one.profileTable({
        from: r.userTable.id,
        to: r.profileTable.userId,
      }),
      organizations: r.many.organizationTable({
        from: r.userTable.id.through(r.userToOrganizationTable.userId),
        to: r.organizationTable.id.through(
          r.userToOrganizationTable.organizationId,
        ),
      }),
    },

    organizationTable: {
      users: r.many.userTable({
        from: r.organizationTable.id.through(
          r.userToOrganizationTable.organizationId,
        ),
        to: r.userTable.id.through(r.userToOrganizationTable.userId),
      }),
    },

    postTable: {
      anthor: r.one.userTable({
        from: r.postTable.authorId,
        to: r.userTable.id,
      }),
    },
  };
});
