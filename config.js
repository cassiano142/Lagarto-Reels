const SUPABASE_URL = "https://xnusrcclhpcapiawjjzj.supabase.co";
const SUPABASE_KEY = "sb_publishable_YKggcJR2XUiBEsP8VE1pQA_Tch_jht-";
// Cloudinary (upload direto do navegador). O preset "Lagartotv" precisa estar como UNSIGNED.
const CLOUDINARY_CLOUD_NAME = "ytbvkyzr";
const CLOUDINARY_PRESET = "Lagartotv";
// Chave PÚBLICA das notificações (VAPID). Veja o passo a passo em notificacoes/LEIA-ME.md
const VAPID_PUBLIC_KEY = "BMOLRrURduPsuoFIaZWkySXVi_Mjry6UuSfl9c3wbf3IN72PGIne0Xd2K2WCR5kZHIvU6GjiP_wk9MYm4gzt78I";

// Servidor TURN (faz a ponte das lives e chamadas quando a conexão direta falha)
const TURN_SERVERS = [
  {
    urls: [
      "turn:free.expressturn.com:3478",
      "turn:free.expressturn.com:3478?transport=tcp"
    ],
    username: "000000002113476353",
    credential: "yYiUXpBMKFFjuF6o3rnJkTVeSkw="
  }
];
