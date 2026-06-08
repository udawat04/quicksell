import {prisma} from "@/src/lib/db/prisma"


export async function GET() {
const user = await prisma.user.findMany();

return Response.json({
    success:true,
    user
})
}

