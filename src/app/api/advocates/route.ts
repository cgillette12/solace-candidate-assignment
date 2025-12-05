import db from "../../../db";
import { advocates } from "../../../db/schema";


export async function GET() {
  const data = await db.select().from(advocates).limit(100);

  if(data.length === 0) {
    return new Response("No advocates found", { status: 404 });
  }

  return Response.json({ data });
}
