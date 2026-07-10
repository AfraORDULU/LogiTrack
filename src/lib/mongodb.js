//MongoDB uygulaması ile Next.js projen arasında güvenli,tek bir bağlantı köprüsü kurar

import { MongoClient } from "mongodb";  //resmi bağlantı motorunu kodun içine çağırıyoruz

const uri = process.env.MONGODB_URI;  // veritabanımızın gizli adresini öğrenmeye çalışıyoruz
//bu adres kodun içine doğrudan yazılmaz gizli bir dosyadan (process.env) okunur

const options = {};  //bağlanırken mongodb ye iletmek istediğimiz özel ayarlar varsa buraya yazarız
//şimdilik içi boş standart ayarlarla bağlanıyoruz

//ileride kullanacağımız "bağlantı nesnesi" ve "bağlantı sözü (promise)" 
// için hafızada boş yer revize ediyoruz
let client;
let clientPromise;

//güvenlik kontrolü kod burada durup kontrol ediyor
//Az önce aramaya çalıştığımız gizli veri tabanı adresi boş mu kalmış?
//Eğer sen gizli dosyaya şifreyi/adresi yazmayı unuttuysan, 
// kod projenin devam etmesine izin vermiyor ve seni uyarıyor
if (!uri) {
  throw new Error("Please define the MONGODB_URI environment variable");
}

//yazılım şu an hangi durumda (NODE_ENV)
if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) { //bilg ortak küresel hafızasında (global) daha önceden açtığımız, hazır duran bir depo anahtarı (_mongoClientPromise) var mı?" 
    client = new MongoClient(uri, options); //yoksa yeni bir bağlantı kur ve 
    global._mongoClientPromise = client.connect();  //bunu  ortak hafızaya kilitle
  }
  clientPromise = global._mongoClientPromise; // ortak hafızadaki o tek ve güvenli anahtarı clientPromise değişkenimize eşitle 

} else {  
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}
export default clientPromise;  //projedeki diğer dosyalar 
//alıp kullanabilsin diye dışarıya fırlatıyoruz (export).
