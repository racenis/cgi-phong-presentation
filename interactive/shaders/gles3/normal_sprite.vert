#version 300 es

// TRAMWAY DRIFT AND DUNGEON EXPLORATION SIMULATOR 2022
// All rights reserved.

precision highp float;

layout (location = 0) in vec3 Position;		// vertex position
layout (location = 3) in vec2 VOffset;		// screen space transform
layout (location = 1) in vec2 VertUV;		// texture coordinates
layout (location = 4) in float Verticality; // how vertical should a sprite be
layout (location = 5) in uint TexIndex;		// texture index

layout (std140) uniform Matrices {
    mat4 projection;
    mat4 view;
	vec4 view_pos;
};

layout (std140) uniform ModelMatrices {
    mat4 model;
	uvec4 model_lights;
	vec4 sun_direction;
	vec4 sun_color;
	vec4 ambient_color;
	float time;
	float sun_weight;
	float screen_width;
	float screen_height;
	vec4 colors[15];
	vec4 specular[15];
	vec4 texture_transforms[15];
	vec4 l00;
    vec4 l1m1; vec4 l10; vec4 l11;
    vec4 l2m2; vec4 l2m1; vec4 l20; vec4 l21; vec4 l22;
};

out vec2 vert_uv;
flat out uint vert_tex_index;

void main() {
	vec4 screen_pos = projection * view * model * vec4(Position, 1.0);
	
    gl_Position = screen_pos + vec4(VOffset, 0.0, 0.0);

    vert_uv = VertUV;
	vert_tex_index = TexIndex;
}