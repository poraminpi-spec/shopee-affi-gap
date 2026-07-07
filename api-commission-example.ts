// ฝั่งเว็บ live-ads-the-na — endpoint รับ Est. Commission จาก extension
// วางที่: app/api/commission/route.ts  (ให้เหมือนแนวเดียวกับ /api/live, /api/ads เดิม)
// extension เรียกแบบ: POST /api/commission?key=<KEY>   body = { rows: [...] }

import { NextRequest, NextResponse } from "next/server";

const KEY = "923011181d7222d6d874fcc81e0147710ae83bcb"; // ★ ใช้ค่าเดียวกับ endpoint เดิม (ควรย้ายไป env)

export async function POST(req: NextRequest) {
  if (req.nextUrl.searchParams.get("key") !== KEY) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  const { rows } = await req.json();
  if (!Array.isArray(rows)) {
    return NextResponse.json({ ok: false, error: "bad payload" }, { status: 400 });
  }

  // แต่ละ row = {
  //   business, ymd:'2026-07-05', est_commission (บาท), est_income, total_income,
  //   gmv, clicks, orders, item_sold
  // }
  // upsert ด้วย key (business + ymd) เพื่อ 1 ช่อง/1 วัน = 1 แถว (ดึงซ้ำได้ไม่เบิ้ล)
  //
  // ── ตัวอย่าง Supabase ──
  // const sb = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE!);
  // await sb.from("shopee_commission").upsert(
  //   rows.map((r) => ({
  //     business: r.business, ymd: r.ymd, est_commission: r.est_commission,
  //     est_income: r.est_income, total_income: r.total_income, gmv: r.gmv,
  //     clicks: r.clicks, orders: r.orders, item_sold: r.item_sold,
  //     updated_at: new Date().toISOString(),
  //   })),
  //   { onConflict: "business,ymd" }
  // );

  console.log("[commission ingest]", rows.length, "rows");
  return NextResponse.json({ ok: true, saved: rows.length });
}

// ให้หน้า /ads ดึงไปโชว์ (กราฟ/ตาราง Est. Commission รายวันต่อช่อง)
export async function GET(req: NextRequest) {
  if (req.nextUrl.searchParams.get("key") !== KEY) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  // const business = req.nextUrl.searchParams.get("business");
  // const q = sb.from("shopee_commission").select("*").order("ymd", { ascending: true });
  // if (business) q.eq("business", business);
  // const { data } = await q;
  // return NextResponse.json({ ok: true, data });
  return NextResponse.json({ ok: true, data: [] });
}
