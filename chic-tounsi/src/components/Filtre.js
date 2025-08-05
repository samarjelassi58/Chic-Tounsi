import React, { useEffect, useRef } from "react";
import $ from "jquery";
import "jquery-ui/ui/widgets/slider";
import "jquery-ui/themes/base/all.css"; // Importation des styles nécessaires pour jQuery UI

const Filtre = ({ donneesFiltres, onFilterChange }) => {
  const sliderRef = useRef(null);

  // Initialisation du slider avec jQuery UI
  useEffect(() => {
    const $slider = $(sliderRef.current);

    $slider.slider({
      range: true,
      min: 0,
      max: 500, // Plage de prix mise à jour à 500 TND
      values: [0, 500], // Valeurs initiales mises à jour
      slide: function (event, ui) {
        $("#facet_label").html(
          `${ui.values[0]}&nbsp;TND - ${ui.values[1]}&nbsp;TND`
        );
        onFilterChange("prix", ui.values); // Appelle la fonction pour signaler un changement
      },
    });

    // Nettoyage lors du démontage du composant
    return () => {
      if ($slider.slider) {
        $slider.slider("destroy");
      }
    };
  }, [onFilterChange]);

  // Gestion du changement de filtre pour les marques
  const handleMarqueChange = (e) => {
    const { name, checked } = e.target;
    onFilterChange("marques", name, checked);
  };

  // Gestion du changement de filtre pour les statuts
  const handleStatutChange = (e) => {
    const { name, checked } = e.target;
    onFilterChange("statuts", name, checked);
  };

  return (
    <div className="p-4 border rounded">
      <h3 className="text-lg font-bold mb-2">Filtrer par</h3>

      {/* Filtre par marques */}
      <div className="mb-4">
        <h4 className="text-md font-semibold mb-2">Marques</h4>
        {donneesFiltres.marque.map((marque) => (
          <div key={marque} className="mb-2">
            <label>
              <input
                type="checkbox"
                className="mr-2"
                name={marque}
                onChange={handleMarqueChange}
              />
              {marque}
            </label>
          </div>
        ))}
      </div>

      {/* Filtre par statut */}
      <div className="mb-4">
        <h4 className="text-md font-semibold mb-2">Statut</h4>
        {donneesFiltres.statut.map((statut) => (
          <div key={statut} className="mb-2">
            <label>
              <input
                type="checkbox"
                className="mr-2"
                name={statut}
                onChange={handleStatutChange}
              />
              {statut}
            </label>
          </div>
        ))}
      </div>

      {/* Filtre par plage de prix */}
      <div className="mb-4">
        <h4 className="text-md font-semibold mb-2">Plage de prix</h4>
        <p id="facet_label">0&nbsp;TND - 500&nbsp;TND</p>{" "}
        {/* Texte initial mis à jour */}
        <div id="slider-range" ref={sliderRef}></div>
      </div>
    </div>
  );
};

export default Filtre;
