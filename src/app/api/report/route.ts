import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { data, error } = await supabase
      .from('reports')
      .insert([
        {
          category: body.category,
          description: body.description,
          latitude: body.latitude,
          longitude: body.longitude,
          severity: body.severity,
        },
      ])
      .select();

    return Response.json({
      data,
      error,
    });
  } catch (error) {
    return Response.json({
      error,
    });
  }
}