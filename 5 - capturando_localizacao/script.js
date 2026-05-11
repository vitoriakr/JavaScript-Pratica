// localiza
const btnLocalizar = document.getElementById("localiza");
btnLocalizar.addEventListener("click", () => {

    // funcao para exibir a posicao
    function showPosition(position) {
        let latitude = position.coords.latitude;
        let longitude = position.coords.longitude;

        console.log( "Latitude: " + latitude + "Longitude: " + longitude);

        // Exibindo também na tela
        document.getElementById("map").innerHTML =
            "<strong>Latitude:</strong> " + latitude + "<br>" +
            "<strong>Longitude:</strong> " + longitude;
    }

    let coordenadas = navigator.geolocation.getCurrentPosition(showPosition);
});