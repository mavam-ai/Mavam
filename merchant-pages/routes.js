const integrationProviderIds = {
  'Google Ads':'google', 'Meta Ads':'meta', 'TikTok Ads':'tiktok', GrabAds:'grab',
  Shopify:'shopify', WooCommerce:'woocommerce', 'Gojek (GoBiz)':'gojek',
  Stripe:'stripe', Xendit:'xendit', BambooHR:'bamboohr', HiBob:'hibob', DocuSign:'docusign'
};
const merchantRoutes = {
  ...Object.fromEntries(Object.entries(integrationProviderIds).map(([name,id])=>
    ['integrations/'+id,[name,'settings','Integrations','integrations']])),
  'ai/recommendations':['AI recommendations','ai','AI','ai/chat'],
  sales:['Sales','sales'],
  'sales/orders':['Orders','sales'], 'sales/products':['Products & inventory','sales'], 'sales/channels':['Channels','sales'],
  payments:['Payments','payments'],
  'payments/transactions':['Transactions','payments'], 'payments/payouts':['Payouts','payments'], 'payments/disputes':['Disputes','payments'],
  hr:['HR','hr'], 'hr/team':['Team','hr'], 'hr/leave':['Leave','hr'], 'hr/hiring':['Open roles','hr'],
  contracts:['Contracts','contracts'], documents:['Document library','contracts'],
  team:['Team & roles','settings','Settings','settings'],
  'settings/audit':['Audit log','settings','Settings','settings']
};
