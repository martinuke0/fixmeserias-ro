# FixMeserias RO

Marketplace practic pentru meseriași (electricieni, instalatori, handymen) în România.

## De ce există (problemă reală)
- Deficit major de forță de muncă calificată (~600.000 posturi, lista oficială de ocupații deficitare).
- Electricienii și instalatorii sunt printre cei mai căutați.
- Oamenii pierd timp și bani găsind pe cineva de încredere.
- HomeRun crește, dar piața rămâne fragmentată și de calitate variabilă.

## Ce face aplicația (MVP gata de deploy)
- Filtrare pe oraș + categorie
- Profiluri cu rating, preț, experiență
- Cerere de ofertă / programare (mock)
- Arhitectură curată Next.js 14 App Router + Tailwind
- Date mock – rulează imediat, ușor de înlocuit cu Supabase

## Stack (simplu, enterprise-grade, KISS)
- Next.js 14 (App Router)
- Tailwind CSS
- Mock data (găsește în `data/providers.js`)
- Deploy: Vercel (1 click)
- Următorii pași: Supabase Auth + DB, Stripe pentru comision, geolocație

## Cum rulezi
```bash
npm install
npm run dev
```

## Plan de acțiune practic (ca să faci bani)

### Săptămâna 1-2: Validare + Supply
1. Alege 1-2 orașe (București + Cluj sau Timișoara).
2. Sună / mergi personal la 20-30 electricieni și instalatori. Oferă-le lead-uri gratuite primele 10.
3. Cere recenzii reale și poze lucrări.
4. Publică pe Facebook groups locale + OLX "caut electrician" (răspunde și adu-i pe platformă).

### Săptămâna 3-4: Cerere
1. Postări organice: "Am găsit electrician bun în 2 ore – încearcă".
2. Google Ads mici pe "electrician București", "instalator urgent".
3. Parteneriate cu asociații de proprietari / administratori bloc.

### Monetizare
- Comision 10-15% pe job finalizat SAU
- Abonament lunar pentru meseriași (99-199 RON) + lead-uri premium SAU
- Lead fee (plătește ca să vadă numărul / contactează).

### Costuri de pornire
- Aproape 0 (Vercel free + domain ~50 RON/an).
- Marketing organic primii bani.

### Scalare
- Adaugă verificare (CNP + recenzii + foto CI).
- Supabase + autentificare.
- Notificări WhatsApp/SMS.
- Extinde pe alte orașe unde deficitul e mai mare.

**Regulă de aur:** Nu complica. Rezolvă "găsesc pe cineva de încredere azi". Restul vine.

## Licență
MIT – folosește, modifică, vinde.
