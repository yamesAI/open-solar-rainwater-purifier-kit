// SPDX-License-Identifier: MIT
// Parametric OpenSCAD Mounts for Open 12 V Solar Rainwater UV-LED Purifier (Kit 05)
// Renders: (1) Wall-mount dry electronics DIN/box cradle, (2) 38 mm UV-C stainless reactor saddle clip,
// and (3) YF-S201 flow-sensor retention bracket. Print in UV-stabilized PETG or ASA (40% infill).

$fn = 48;

part = "all"; // "all" | "uv_saddle" | "flow_bracket" | "box_spacer"

module uv_reactor_saddle(od = 38.0, wall = 4.0, width = 22.0) {
  difference() {
    union() {
      // Base mounting flange
      translate([-(od/2 + 18), -width/2, 0])
        cube([od + 36, width, 6]);
      // Saddle cradle
      translate([0, 0, od/2 + 4])
        rotate([90, 0, 0])
          cylinder(h = width, d = od + 2*wall, center = true);
    }
    // Reactor bore
    translate([0, 0, od/2 + 4])
      rotate([90, 0, 0])
        cylinder(h = width + 2, d = od + 0.6, center = true);
    // Top snap-in relief slot
    translate([-(od * 0.36), -(width/2 + 1), od/2 + 6])
      cube([od * 0.72, width + 2, od]);
    // 2x M5 wall mounting holes
    for (sx = [-1, 1]) {
      translate([sx * (od/2 + 10), 0, -1])
        cylinder(h = 10, d = 5.4);
    }
  }
}

module flow_sensor_bracket(body_w = 36.0, body_h = 34.0, wall = 3.5) {
  difference() {
    union() {
      translate([-(body_w/2 + 14), -10, 0])
        cube([body_w + 28, 20, 5]);
      translate([-(body_w/2 + wall), -10, 0])
        cube([body_w + 2*wall, 20, body_h/2 + wall]);
    }
    // YF-S201 body pocket
    translate([-body_w/2, -12, 5])
      cube([body_w, 24, body_h]);
    // Cable zip-tie slots
    for (sx = [-1, 1]) {
      translate([sx * (body_w/2 + 8), 0, -1])
        cylinder(h = 8, d = 4.8);
    }
  }
}

module dry_box_standoff(h = 12.0) {
  // Keeps IP65 electronics box elevated off damp wall surface
  difference() {
    cylinder(h = h, d1 = 22, d2 = 16);
    translate([0, 0, -1]) cylinder(h = h + 2, d = 5.4);
  }
}

if (part == "uv_saddle" || part == "all") {
  uv_reactor_saddle();
}
if (part == "flow_bracket" || part == "all") {
  translate([0, 52, 0]) flow_sensor_bracket();
}
if (part == "box_spacer" || part == "all") {
  for (i = [0:3]) {
    translate([-36 + i * 24, -42, 0]) dry_box_standoff();
  }
}
