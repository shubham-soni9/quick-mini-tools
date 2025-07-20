export const powercalculatorFAQs = [
  {
    question: "What is a Power Calculator?",
    answer: "A tool that calculates the rate of energy transfer or work done per unit time, measured in watts (W)."
  },
  {
    question: "What is the basic formula for power?",
    answer: "Power (P) = Work (W) / Time (t) or P = Energy (E) / Time (t), measured in watts (joules per second)."
  },
  {
    question: "What are the common units of power?",
    answer: "Watts (W), kilowatts (kW), megawatts (MW), horsepower (hp), and BTUs per hour (BTU/h)."
  },
  {
    question: "How do I convert watts to horsepower?",
    answer: "1 horsepower ≈ 745.7 watts. Divide watts by 745.7 to get hp."
  },
  {
    question: "What's the difference between power and energy?",
    answer: "Power is the rate of energy transfer (watts), while energy is the total work done (joules or watt-hours)."
  },
  {
    question: "How do I calculate electrical power?",
    answer: "P = V × I (Voltage × Current) or P = I² × R (Current² × Resistance)."
  },
  {
    question: "What is mechanical power?",
    answer: "Power in mechanical systems: P = Force × Velocity or P = Torque × Angular Velocity."
  },
  {
    question: "How does power relate to efficiency?",
    answer: "Efficiency = (Useful Power Output / Total Power Input) × 100%."
  },
  {
    question: "What is instantaneous power vs. average power?",
    answer: "Instantaneous is power at a moment, while average is total work divided by total time."
  },
  {
    question: "How do I calculate power in an AC circuit?",
    answer: "For resistive loads: P = Vrms × Irms × Power Factor (cos φ)."
  },
  {
    question: "What is the power factor?",
    answer: "Ratio of real power (doing work) to apparent power (supplied), ranging from 0 to 1."
  },
  {
    question: "How do I calculate power for rotational systems?",
    answer: "P = τ × ω (Torque × Angular Velocity in radians per second)."
  },
  {
    question: "What is peak power vs. continuous power?",
    answer: "Peak is maximum short-term output; continuous is sustainable long-term output."
  },
  {
    question: "How does voltage affect power in electrical systems?",
    answer: "Higher voltage allows lower current for the same power, reducing energy loss (P = V × I)."
  },
  {
    question: "What is reactive power?",
    answer: "Power that oscillates between source and load in AC systems (measured in VARs)."
  },
  {
    question: "How do I calculate solar panel power output?",
    answer: "P = Solar Irradiance × Area × Efficiency. Example: 1000 W/m² × 1.6 m² × 20% = 320 W."
  },
  {
    question: "What is the power consumption of a household appliance?",
    answer: "Check its label for watts (W) or calculate as P = V × I (e.g., 120V × 5A = 600W)."
  },
  {
    question: "How do I calculate power from a battery?",
    answer: "P = V × I, where V is battery voltage and I is discharge current."
  },
  {
    question: "What is the relationship between power and heat?",
    answer: "Power dissipated as heat: P = I² × R (Joule heating) or P = ΔT / Rth (thermal resistance)."
  },
  {
    question: "How do I calculate hydraulic power?",
    answer: "P = Q × Δp (Flow Rate × Pressure Difference), with units like watts or horsepower."
  },
  {
    question: "What is the power output of an engine?",
    answer: "Typically measured in horsepower (hp) or kilowatts (kW); 1 hp ≈ 0.746 kW."
  },
  {
    question: "How do I calculate power in a wind turbine?",
    answer: "P = ½ × ρ × A × v³ × Cp (air density, swept area, wind speed, power coefficient)."
  },
  {
    question: "What is the power of a human?",
    answer: "Average sustained output: ~100W (0.13 hp). Peak: ~1,500W (2 hp) for short bursts."
  },
  {
    question: "How does gear ratio affect power?",
    answer: "Power remains constant (ignoring losses), but torque and speed change inversely."
  },
  {
    question: "What is the power loss in transmission lines?",
    answer: "P_loss = I² × R (current² × resistance). High-voltage transmission reduces losses."
  },
  {
    question: "How do I calculate power for a pump?",
    answer: "P = (Q × ρ × g × H) / η (flow rate, density, gravity, head height, efficiency)."
  },
  {
    question: "What is the power of a laser?",
    answer: "Measured in watts (W); milliwatts (mW) for pointers, kilowatts (kW) for industrial lasers."
  },
  {
    question: "How do I calculate power in a speaker?",
    answer: "P = V² / R (for RMS voltage) or P = I² × R, but loudness depends on sensitivity too."
  },
  {
    question: "What is the power consumption of a CPU?",
    answer: "Modern CPUs range from 15W (mobile) to 300W (high-end desktop). Use P = V × I."
  },
  {
    question: "How do I calculate power for a rocket?",
    answer: "P = ½ × ṁ × v² (mass flow rate × exhaust velocity²), often in megawatts."
  },
  {
    question: "What is the power output of a nuclear reactor?",
    answer: "Typical reactors: 1,000 MWe (megawatts electrical). Thermal output is ~3× higher."
  },
  {
    question: "How do I calculate power in a bicycle?",
    answer: "P = Force on pedals × Cadence (rpm) × Crank length × 2π / 60."
  },
  {
    question: "What is the power of a lightning bolt?",
    answer: "Peak power ~1 TW (terawatt), but lasts microseconds. Energy: ~1 GJ (gigajoule)."
  },
  {
    question: "How do I calculate power for an LED?",
    answer: "P = V_f × I (Forward Voltage × Current). Example: 3V × 0.02A = 0.06W (60 mW)."
  },
  {
    question: "What is the power output of a solar flare?",
    answer: "Up to 10²⁵ watts (100 yottawatts), equivalent to billions of nuclear bombs."
  },
  {
    question: "How do I calculate power in a steam turbine?",
    answer: "P = ṁ × (h_in - h_out) (mass flow rate × enthalpy drop), typically in MW."
  },
  {
    question: "What is the power consumption of a data center?",
    answer: "Large centers use 20-50 MW (like small cities). Efficiency measured as PUE (Power Usage Effectiveness)."
  },
  {
    question: "How do I calculate power for a hydroelectric dam?",
    answer: "P = η × ρ × g × Q × H (efficiency, water density, gravity, flow rate, height)."
  },
  {
    question: "What is the power output of a human heart?",
    answer: "~1-5 watts (continuously pumping ~7,200 liters/day against blood pressure)."
  },
  {
    question: "How do I calculate power in a radio transmitter?",
    answer: "P = V × I (DC input) or measure RF output with a wattmeter. Efficiency matters."
  },
  {
    question: "What is the power of a typical car engine?",
    answer: "Compact cars: ~100 hp (75 kW). Performance cars: 300-1,000 hp (224-746 kW)."
  },
  {
    question: "How do I calculate power for a conveyor belt?",
    answer: "P = F × v (Force to move belt × velocity) + lifting power (if inclined)."
  },
  {
    question: "What is the power consumption of a space heater?",
    answer: "Typically 1,500W (1.5 kW). Check label: P = V × I (e.g., 120V × 12.5A = 1,500W)."
  },
  {
    question: "How do I calculate power in a magnetic field?",
    answer: "P = I² × R (for coils), or P = B² × V / (2μ₀τ) (energy density × volume / time)."
  },
  {
    question: "What is the power output of a microwave oven?",
    answer: "Commonly 700-1,200W (cooking power). Input power is higher due to inefficiency."
  },
  {
    question: "How do I calculate power for a drone?",
    answer: "P = Thrust × Velocity / Propeller Efficiency. Battery life depends on power draw."
  },
  {
    question: "What is the power of a typical wind turbine?",
    answer: "Modern turbines: 2-8 MW (megawatts). Offshore turbines can exceed 15 MW."
  },
  {
    question: "How do I calculate power in a photodiode?",
    answer: "P = Optical Power × Responsivity (A/W) × Voltage (for photoconductive mode)."
  },
  {
    question: "What is the power consumption of a refrigerator?",
    answer: "100-800W when running (compressor on). Annual average: ~1.5 kW·h/day."
  },
  {
    question: "How do I calculate power for a satellite?",
    answer: "Solar array power: P = Solar Constant × Area × Efficiency × (1 - Albedo)."
  },
  {
    question: "What is the power output of a muscle?",
    answer: "Human muscle: ~50-100 W/kg. Olympic sprinters: ~2,000W peak (3 hp)."
  }
];