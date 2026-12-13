// WEIYANG litigation island — 12-11 C：舊法院外觀（v424，已被 wy-isle-build.js 的 wyLitNew 取代、一直隱形）不再建立；
// 只留中央大旗（wy-doors.js flagBase 會把它移到新建築頂樓正中間）。
export function createLitigationFlag(parent,T){
 // Orange ceremonial flag above central roof, with the unchanged original WEIYANG artwork.
 // Flag is in parent island coordinates, not scaled with the courthouse.
 const banner=new T.Group();banner.name='WEIYANG_LITIGATION_FLAG';parent.add(banner);
 const pole=new T.Mesh(new T.CylinderGeometry(.12,.12,12.0,12),new T.MeshStandardMaterial({color:'#d8b36c',metalness:.55,roughness:.32}));
 pole.position.set(0,18.0,-2.0);banner.add(pole);
 const cloth=new T.Mesh(new T.PlaneGeometry(6.4,4.2),new T.MeshStandardMaterial({color:'#D94F32',side:T.DoubleSide,roughness:.82}));
 cloth.position.set(3.3,21.65,-2.0);banner.add(cloth);
 const logoTexture=new T.TextureLoader().load('office-logo-1280.png');
 logoTexture.colorSpace=T.SRGBColorSpace;
 const logo=new T.Mesh(new T.PlaneGeometry(3.4,3.4),new T.MeshBasicMaterial({map:logoTexture,transparent:true,side:T.DoubleSide,depthWrite:false}));
 logo.position.set(3.3,21.65,-1.97);banner.add(logo);
 return banner;
}
