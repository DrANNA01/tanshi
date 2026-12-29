export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ok:false});
  const { event_id } = req.body || {};
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  await fetch(`https://graph.facebook.com/v21.0/${process.env.PIXEL_ID}/events?access_token=${process.env.META_TOKEN}`, {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({data:[{
      event_name:'Lead',
      event_time:Math.floor(Date.now()/1000),
      event_id:event_id,
      action_source:'website',
      event_source_url:req.headers.referer,
      user_data:{
        client_ip_address:ip,
        client_user_agent:req.headers['user-agent'],
        fbp:req.headers.cookie?.match(/_fbp=([^;]+)/)?.[1],
        fbc:req.headers.cookie?.match(/_fbc=([^;]+)/)?.[1]
      }
    }]})
  });
  return res.status(200).json({ok:true});
}
