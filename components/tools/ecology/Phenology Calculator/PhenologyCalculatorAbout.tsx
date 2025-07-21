import React from "react";

const PhenologyCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h1 className="text-3xl font-bold mb-6">About the Phenology Calculator</h1>
            
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Understanding Phenology</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Phenology is the study of periodic biological events in relation to climatic conditions. Our Phenology Calculator is an advanced tool designed to analyze, predict, and visualize the timing of these natural events, helping researchers, farmers, conservationists, and climate scientists understand and anticipate seasonal changes in biological systems.
              </p>
              <p className="text-base-content/80 leading-relaxed">
                From predicting bloom times to forecasting insect emergence patterns, this calculator integrates decades of phenological research with modern climate data to provide accurate projections for various applications.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Key Features</h2>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Growing Degree Day (GDD) Calculations:</strong> Track heat accumulation for plant and insect development
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Species-Specific Models:</strong> Custom algorithms for hundreds of plant and animal species
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Climate Change Projections:</strong> Model phenological shifts under different climate scenarios
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Historical Comparison:</strong> Compare current observations with long-term phenological records
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Geospatial Analysis:</strong> Map phenological events across regions with varying climate conditions
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Agricultural Applications:</strong> Predict optimal planting and harvest dates
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Scientific Foundations</h2>
              
              <h3 className="text-xl font-medium mb-2">Thermal Time Models</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The calculator uses accumulated heat units (Growing Degree Days) based on the concept that biological development occurs only above a species-specific base temperature. This approach, developed from Reaumur's work in 1735 and refined by modern ecologists, allows accurate prediction of developmental milestones.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Chill Requirements</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                For many temperate species, winter chilling is required to break dormancy. The calculator incorporates Utah, Dynamic, and Chill Portions models to assess whether plants and insects have received sufficient cold exposure before spring development can begin.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Photoperiod Interactions</h3>
              <p className="text-base-content/80 leading-relaxed">
                Many species use day length as a secondary cue. The calculator accounts for photoperiodic requirements that may modify temperature-driven development, especially for latitude-sensitive species.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Applications</h2>
              
              <h3 className="text-xl font-medium mb-2">Agriculture and Horticulture</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Farmers can predict optimal planting dates, anticipate pest outbreaks, and schedule harvests. Vineyards use phenology models to forecast veraison and harvest times, while orchard managers track bloom periods for pollination planning.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Ecological Research</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Scientists study phenological mismatches caused by climate change, such as when flowers bloom before their pollinators emerge. The calculator helps quantify these temporal shifts and their ecological consequences.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Public Health</h3>
              <p className="text-base-content/80 leading-relaxed">
                Predicting mosquito emergence and pollen seasons helps public health officials prepare for disease vectors and allergy seasons. The calculator integrates with disease risk models for comprehensive forecasting.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Methodology</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The calculator processes data through several analytical stages:
              </p>
              <ol className="list-decimal pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Data Input:</strong> Users provide location, species, and optional historical observations
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Climate Data Processing:</strong> The system integrates temperature records and forecasts
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Model Selection:</strong> Species-specific algorithms are applied (e.g., GDD with base 10°C for grapes)
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Threshold Analysis:</strong> The tool calculates when accumulated units surpass developmental thresholds
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Output Generation:</strong> Results show predicted dates with confidence intervals based on climate variability
                </li>
              </ol>
              <p className="text-base-content/80 leading-relaxed">
                Advanced users can adjust model parameters, incorporate local observations for calibration, and run sensitivity analyses.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">User Guidance</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                For best results:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  Select the most specific species model available (e.g., 'Red Emperor apple' rather than just 'apple')
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Provide local temperature data when possible - regional averages reduce accuracy
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Record actual observed phenological events to improve future model calibration
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Compare multiple models when available (e.g., GDD vs. spring index models)
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Consider microclimate effects that may differ from weather station data
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                The calculator includes tutorials demonstrating applications for common use cases in agriculture, ecology, and climate studies.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Limitations</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                While powerful, consider these constraints:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  Models may not account for extreme weather events or unprecedented climate conditions
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Genetic variations within species can affect phenological responses
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Urban heat islands or other microclimates may require local adjustments
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Novel species interactions under climate change may create emergent patterns
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                Ground-truthing predictions with local observations remains essential for critical applications.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Climate Change Context</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The calculator reveals how global warming affects biological timing:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  Average advances of 2-3 days per decade in spring events across temperate regions
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Differential shifts causing trophic mismatches (e.g., birds arriving after caterpillar peaks)
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Extended growing seasons with complex ecological consequences
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                Users can compare current projections with historical baselines to quantify climate change impacts.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Future Developments</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Planned enhancements include:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  Integration with real-time sensor networks and satellite phenology data
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Machine learning algorithms that improve predictions with user-contributed observations
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Expanded library of tropical and marine species models
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Mobile app for field data collection and model validation
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Coupled models that simulate species interactions and community-level responses
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                We collaborate with phenological networks worldwide to continuously improve the calculator's accuracy and applicability across ecosystems and use cases.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhenologyCalculatorAbout;