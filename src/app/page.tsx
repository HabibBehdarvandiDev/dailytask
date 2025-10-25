import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";

export default async function Home() {
    const session = await getServerSession(authOptions);

    if (!session) return <span>Please sign in.</span>;

    return (
        <div>
            <h1>Server Component</h1>
            <pre>{JSON.stringify(
                    {
                        id: session.user?.id,
                        email: session.user?.email,
                        name: session.user?.name,
                        role: session.user?.role,
                        workspace_id: session.user?.workspace_id,
                        image: session.user?.image,
                        emailVerified: session.user?.emailVerified
                            ? session.user?.emailVerified.toISOString()
                            : null,
                    },
                    null,
                    2
                )}</pre>
        </div>
    );
}
