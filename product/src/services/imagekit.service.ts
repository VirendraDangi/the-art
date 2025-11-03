import ImageKit from 'imagekit';
import { v4 as uuid } from 'uuid';
 



const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY!,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT! 
});

export const uploadImage = async({buffer,folder="/product"}:{buffer:Buffer,filename?:string,folder?:string})=>{
               
      const res = await imagekit.upload({
        file:buffer ,
        fileName : uuid() ,
        folder
      }) ;

      return {
             
        url : res.url ,
        thumbnail : res.thumbnailUrl ,
        id : res.fileId

      }
                



}
