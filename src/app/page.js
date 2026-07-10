//route.js adresine istek atıp kargo verilerini (res) teslima alır ve kullanıcı
//sayfaya girerken dolu bir kargo takip ekranı (HTML) üretir 

//aşçıbaşından (apı) kargoları isteyecek yardımcı fonk
async function getShipments(){
  //az önce yazdığımız api adresine gizlice istek atıyoruz 
  const res =await fetch('http://localhost:3000/api/shipments', {
    //  60 saniyelik cache kuralı
    next: { revalidate: 60 }
  });
  if(!res.ok){
    throw new Error('kargolar mutfaktan gelmedi');

  }
  return res.json();//gelen kargo verilerinei javascrips objesine çevirdik

}

export default async function LogiTrackPage() {
  //yardımcı fonk çağırıp kargo listesini teslim alıyoruz
  const shipments=await getShipments();
  return(
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        LogiTrack - Kargo Takip Paneli (SSR)
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Eğer veri tabanında hiç kargo yoksa kullanıcıya mesaj gösteriyoruz */}
        {shipments.length === 0 ? (
          <p className="text-gray-500">Henüz sistemde kayıtlı kargo bulunamadı.</p>
        ) : (
          // Kargo varsa döngüye girip kargoları listeleyeceğiz (Buraya CSR kartı gelecek)
          shipments.map((shipment) => (
            <div key={shipment._id} className="border p-4 rounded bg-white shadow-sm">
              <h2 className="text-xl font-semibold text-gray-800">📦 Takip No: {shipment.trackingNumber}</h2>
              <p className="text-gray-600 mt-2">Durum: <span className="font-bold text-green-600">{shipment.status}</span></p>
            </div>
          ))
        )}
      </div>
    </div>
  );


}
