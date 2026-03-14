# Task: TMFT Hardware and Fluidic Architecture Design

**Goal:** Design the technical specifications for the Topological Magneto-Fluidic Transformation system. Focus on the electromagnetic array configurations required to maintain stable Hopfions (fluidic knots) in a medium. Document the field strength requirements and fluid viscosity constraints. Save the system architecture and hardware specs to a file in the 'workers/' subdirectory.

**Result:**
The TMFT technical blueprint specifies a 12-channel spherical dodecahedral coil array for 3D vector field synthesis and Hopfion stabilization. The electromagnetic control array integrates nested tri-axial Helmholtz pairs for 0.5-1.5 T static bias, 6 Maxwell coil pairs for 25-50 T/m gradients, and polar helical RF micro-coils for chiral nucleation. The magneto-fluidic chamber is a 50 mm monocrystalline sapphire sphere housing a chiral ferromagnetic nematic colloid with dynamic viscosity strictly regulated between 80 and 150 mPa·s. Real-time control is managed via a Xilinx Virtex UltraScale+ FPGA with 24-bit DACs at 5 MSPS, while diagnostics are performed through dual-axis polarized laser scanning confocal microscopy at 120 FPS to map 3D director fields.

**Key Findings:**
- The 12-channel dodecahedral coil geometry is essential for synthesizing the precise 3D chiral field permutations needed for Hopf index stability.
- Fluid viscosity must be maintained between 80-150 mPa·s; levels below 80 cause turbulence, while levels above 150 prevent necessary topological reconfiguration.
- Electromagnetic control requires high-speed modulation with slew rates of 800 T/m/s and angular resolution of 0.05 degrees for field vectors.
- A sapphire chamber and polarized laser scanning confocal microscopy enable real-time 3D mapping of the fluidic director field under sub-millisecond feedback latency.

**Metadata:**
- Worker: worker-Topo-3
- Tokens: 5962
- Duration: 40.4s
- Confidence: high
