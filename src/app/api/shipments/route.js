//route.js mangodb ye bağlanan API (GET,POST)
//mongodb.js anahtarlarını kullanarak veri tabanından kargoları çeker

//lib klasöründeki depo anahtarını çağırıyoruz
import clientPromise from "@/lib/mongodb";
import {NextResponse} from "next/server";

export const revalidate=60; //(cashe)Next.js bu sayfadan çekilen largo takip verilerini 
//60 saniye boyunca hafızasında tutar

//kargo verilerini getiricek olan asenkron GET fonksiyonumuz
export async function GET(){
    try{
        //depo anahtarını kullanarak mongodb uygulamasına bağlanıyoruz
        const client =await clientPromise;

        //bağlandığımız yerin içindeki "LogiTrack" isimli veritabanını seçiyoruz
        const db = client.db("staj_db");

        //O veri tabanındaki "shipments" (Kargolar) koleksiyonuna gidip tüm kargoları buluyoruz
        const shipments = await db.collection("shipments")
        .find({})
        .sort({ updatedAt: -1 }) // -1 demek, en yeni tarihi (büyük olanı) en üste koy demektir
        .toArray();

        //bulduğumuz kargo listesini tarayıcıya bir json olarak servis ediyoruz
        return NextResponse.json(shipments);
    }catch (error){
        //veritabanı kapalıysa veya sorun çıkarsa hata mesajı veriyor
        return NextResponse.json(
            {error: "kargo verileri depodan çekilemedi"},
            {status:500}
        )
    }
}
