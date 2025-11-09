// Map initialization
var map = L.map('map').setView([30.4700,77.1100],10);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    attribution:'&copy; OpenStreetMap contributors'
}).addTo(map);

// 8 Routes
var routes = [
    { name:"Ambala to MMDU", waypoints:[L.latLng(30.3785,76.7767),L.latLng(30.4700,77.1100)] },
    { name:"Yamunanagar to MMDU", waypoints:[L.latLng(30.1290,77.2671),L.latLng(30.4700,77.1100)] },
    { name:"Kurukshetra to MMDU", waypoints:[L.latLng(29.9690,76.8783),L.latLng(30.4700,77.1100)] },
    { name:"Panchkula to MMDU", waypoints:[L.latLng(30.6940,76.8536),L.latLng(30.4700,77.1100)] },
    { name:"Chandigarh to MMDU", waypoints:[L.latLng(30.7333,76.7794),L.latLng(30.4700,77.1100)] },
    { name:"Jagadhri to MMDU", waypoints:[L.latLng(30.1816,77.3049),L.latLng(30.4700,77.1100)] },
    { name:"Ambala Cantt to MMDU", waypoints:[L.latLng(30.3785,76.7767),L.latLng(30.4700,77.1100)] },
    { name:"Saharanpur to MMDU", waypoints:[L.latLng(29.9640,77.5500),L.latLng(30.4700,77.1100)] }
];

var currentRouteControl = null;

// Show Route
function showRoute(index){
    var route = routes[index];
    if(currentRouteControl) map.removeControl(currentRouteControl);

    currentRouteControl = L.Routing.control({
        waypoints: route.waypoints,
        routeWhileDragging:false,
        draggableWaypoints:false,
        addWaypoints:false,
        show:true,
        createMarker:function(i, wp, nWps){
            if(i===0) return L.marker(wp.latLng,{icon:L.icon({iconUrl:'bus_icon.png',iconSize:[35,35]})});
            if(i===nWps-1) return L.marker(wp.latLng,{icon:L.icon({iconUrl:'university_icon.png',iconSize:[35,35]})});
            return L.marker(wp.latLng);
        },
        lineOptions:{
            styles:[
                {color:'red',weight:6,opacity:0.8,dashArray:'8,8'},
                {color:'orange',weight:4,opacity:0.6}
            ]
        }
    }).addTo(map);

    var group = new L.featureGroup(route.waypoints.map(wp=>wp));
    map.fitBounds(group.getBounds(),{padding:[50,50]});
}

// Generate sidebar buttons
var infoBox = document.getElementById('info-box');
routes.forEach((route, idx)=>{
    var btn = document.createElement('button');
    btn.innerText = route.name;
    btn.addEventListener('click',()=>showRoute(idx));
    infoBox.appendChild(btn);
});