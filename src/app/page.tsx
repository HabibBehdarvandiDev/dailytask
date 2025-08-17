import { prisma } from "@/lib/db";

export default async function Home() {
    const users = await prisma.user.findMany();
    return (
        <div>
            {users.length === 0
                ? "no Users Found"
                : users.map((usr, idx) => (
                      <p key={idx}>
                          {usr.first_name} {usr.last_name}
                      </p>
                  ))}
        </div>
    );
}
