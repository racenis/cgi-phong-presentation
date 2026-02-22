#version 300 es

// TRAMWAY DRIFT AND DUNGEON EXPLORATION SIMULATOR 2022
// All rights reserved.

precision highp float;

// what the fuck
struct Light {
	vec4 aa; // light position
	vec4 bb; // light color
	vec4 cc;
	vec4 dd;
};

layout (std140) uniform Matrices {
    mat4 projection;
    mat4 view;
	vec4 view_pos;
};

/*layout (std140) uniform ModelMatrices {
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
};*/

layout (std140) uniform Lights {
	Light scene_lights[50];
};


out vec4 fragment;

in vec2 vert_uv;
in vec3 vert_color;
in vec3 vert_color_add;
in float vert_reflectivity;
flat in uint vert_tex_index;

in vec3 v_out;
in vec3 n_out;
flat in uint TexIndex_out;

flat in vec3 flat_v;

uniform sampler2D sampler[16];



flat in uvec4 f_model_lights;
flat in vec4 f_ambient_color;
flat in vec3 f_sun_direction;
flat in vec3 f_sun_color;
flat in float f_sun_weight;
flat in vec4 f_color;
flat in vec4 f_specular;
flat in vec4 f_texture_transform;

void main() {
	vec4 texcolor;
	
	switch (vert_tex_index) {
	case 0u:
		texcolor = texture(sampler[0], vert_uv);
		break;
	case 1u:
		texcolor = texture(sampler[1], vert_uv);
		break;
	case 2u:
		texcolor = texture(sampler[2], vert_uv);
		break;
	case 3u:
		texcolor = texture(sampler[3], vert_uv);
		break;
	case 4u:
		texcolor = texture(sampler[4], vert_uv);
		break;
	case 5u:
		texcolor = texture(sampler[5], vert_uv);
		break;
	case 6u:
		texcolor = texture(sampler[6], vert_uv);
		break;
	case 7u:
		texcolor = texture(sampler[7], vert_uv);
		break;
	case 8u:
		texcolor = texture(sampler[8], vert_uv);
		break;
	case 9u:
		texcolor = texture(sampler[9], vert_uv);
		break;
	case 10u:
		texcolor = texture(sampler[10], vert_uv);
		break;
	case 11u:
		texcolor = texture(sampler[11], vert_uv);
		break;
	case 12u:
		texcolor = texture(sampler[12], vert_uv);
		break;
	case 13u:
		texcolor = texture(sampler[13], vert_uv);
		break;
	case 14u:
		texcolor = texture(sampler[14], vert_uv);
		break;
	case 15u:
		texcolor = texture(sampler[15], vert_uv);
		break;			
	}

    //fragment = texcolor * vec4(vert_color, 1.0);
	
	
	// NO SHADE ONLY
	//fragment = texcolor;	

	// WARNOCK ONLY
	/*vec3 dpdx = dFdx(v_out);
    vec3 dpdy = dFdy(v_out);
    vec3 n = normalize(cross(dpdx, dpdy));
	
	float shade = dot(n, vec3(0.0, 0.0, 1.0));
	shade *= 1.0 - min((distance(vec3(view_pos), v_out) - 2.0) / 3.0, 1.0);
	vec3 vert_color_b = vec3(shade, shade, shade);
	
	float spec = f_specular.x * pow(dot(n, vec3(0.0, 0.0, 1.0)), f_specular.y);
	vec3 vert_color_add_b = vec3(spec, spec, spec);
	
	fragment = texcolor * vec4(vert_color_b, 1.0);	
	fragment += vec4(vert_color_add_b, 1.0);*/

	// NEWELL NEWELL SANCHA ONLY
	/*vec3 dpdx = dFdx(v_out);
    vec3 dpdy = dFdy(v_out);
    vec3 n = normalize(cross(dpdx, dpdy));
	
	float shade = dot(n, vec3(0.0, 0.0, 1.0));
	shade *= 1.0 - min((distance(vec3(view_pos), v_out) - 2.0) / 3.0, 1.0);
	
	vec3 vert_color_b = vec3(shade, shade, shade);
	
	float spec = f_specular.x * pow(dot(n, normalize(vec3(1.0, 1.0, 1.0))), f_specular.y);
	
	vec3 vert_color_add_b = vec3(spec, spec, spec);
	
	fragment = texcolor * vec4(vert_color_b, 1.0);	
	fragment += vec4(vert_color_add_b, 1.0);*/
	
	// PHONG SHADING ONLY
	vec3 v = v_out;
	vec3 n = normalize(n_out);
	
	// calculate distances to light sources
	float distance1 = length(vec3(scene_lights[f_model_lights.x].aa) - v);
	float distance2 = length(vec3(scene_lights[f_model_lights.y].aa) - v);
	float distance3 = length(vec3(scene_lights[f_model_lights.z].aa) - v);
	float distance4 = length(vec3(scene_lights[f_model_lights.w].aa) - v);
	
	// calculate vertex -> light vectors
	vec3 v_to_light1 = normalize(vec3(scene_lights[f_model_lights.x].aa) - v);
	vec3 v_to_light2 = normalize(vec3(scene_lights[f_model_lights.y].aa) - v);
	vec3 v_to_light3 = normalize(vec3(scene_lights[f_model_lights.z].aa) - v);
	vec3 v_to_light4 = normalize(vec3(scene_lights[f_model_lights.w].aa) - v);
	
	// calculate light attenuation by distance
	float attenuation1 = max(dot(n, v_to_light1), 0.0) * (1.0 / (1.0 + 0.09 * distance1 + 0.032 * (distance1 * distance1)));
	float attenuation2 = max(dot(n, v_to_light2), 0.0) * (1.0 / (1.0 + 0.09 * distance2 + 0.032 * (distance2 * distance2)));
	float attenuation3 = max(dot(n, v_to_light3), 0.0) * (1.0 / (1.0 + 0.09 * distance3 + 0.032 * (distance3 * distance3)));
	float attenuation4 = max(dot(n, v_to_light4), 0.0) * (1.0 / (1.0 + 0.09 * distance4 + 0.032 * (distance4 * distance4)));
	
	float directionality1 = clamp(pow(max(dot(vec3(scene_lights[f_model_lights.x].cc), -v_to_light1), 0.0), scene_lights[f_model_lights.x].cc.w), 0.0, 1.0);
	float directionality2 = clamp(pow(max(dot(vec3(scene_lights[f_model_lights.y].cc), -v_to_light2), 0.0), scene_lights[f_model_lights.y].cc.w), 0.0, 1.0);
	float directionality3 = clamp(pow(max(dot(vec3(scene_lights[f_model_lights.z].cc), -v_to_light3), 0.0), scene_lights[f_model_lights.z].cc.w), 0.0, 1.0);
	float directionality4 = clamp(pow(max(dot(vec3(scene_lights[f_model_lights.w].cc), -v_to_light4), 0.0), scene_lights[f_model_lights.w].cc.w), 0.0, 1.0);

	// take in ambient color and add sun color
	vec3 vert_color_b = vec3(f_ambient_color);
	vert_color_b += f_sun_color * max(dot(n, normalize(f_sun_direction)), 0.0);
	vert_color_b *= f_sun_weight;
	
	// add in light colors
	vert_color_b += vec3(scene_lights[f_model_lights.x].bb) * attenuation1 * directionality1;
	vert_color_b += vec3(scene_lights[f_model_lights.y].bb) * attenuation2 * directionality2;
	vert_color_b += vec3(scene_lights[f_model_lights.z].bb) * attenuation3 * directionality3;
	vert_color_b += vec3(scene_lights[f_model_lights.w].bb) * attenuation4 * directionality4;
	
	// calculate specular intensities
	vec3 view_dir = normalize(vec3(view_pos) - v);
	float specular1 = pow(max(dot(view_dir, reflect(-normalize(vec3(scene_lights[f_model_lights.x].aa) - v), n)), 0.0), f_specular.y);
	float specular2 = pow(max(dot(view_dir, reflect(-normalize(vec3(scene_lights[f_model_lights.y].aa) - v), n)), 0.0), f_specular.y);
	float specular3 = pow(max(dot(view_dir, reflect(-normalize(vec3(scene_lights[f_model_lights.z].aa) - v), n)), 0.0), f_specular.y);
	float specular4 = pow(max(dot(view_dir, reflect(-normalize(vec3(scene_lights[f_model_lights.w].aa) - v), n)), 0.0), f_specular.y);
	
	// calculate specular color
	vec3 specular_color = vec3(0.0, 0.0, 0.0);
	specular_color += f_specular.x * specular1 * vec3(scene_lights[f_model_lights.x].bb) * directionality1;
	specular_color += f_specular.x * specular2 * vec3(scene_lights[f_model_lights.y].bb) * directionality2;
	specular_color += f_specular.x * specular3 * vec3(scene_lights[f_model_lights.z].bb) * directionality3;
	specular_color += f_specular.x * specular4 * vec3(scene_lights[f_model_lights.w].bb) * directionality4;
	
	// add material color
	vert_color_b *= vec3(f_color);
	
	// add specular color
	vec3 vert_color_add_b = mix(vec3(0.0, 0.0, 0.0), specular_color, f_specular.z);
	vert_color_b += mix(specular_color, vec3(0.0, 0.0, 0.0), f_specular.z);
	
	fragment = texcolor * vec4(vert_color_b, 1.0);	
	fragment += vec4(vert_color_add_b, 1.0);
	

	// GOURAUD SHADING ONLY
    //fragment = texcolor * vec4(vert_color, 1.0);	
	//fragment += vec4(vert_color_add, 1.0);
}