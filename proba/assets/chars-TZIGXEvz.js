var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { at as TrianglesDrawMode, au as TriangleFanDrawMode, av as TriangleStripDrawMode, aw as Loader, ax as LoaderUtils, ay as FileLoader, az as MeshPhysicalMaterial, f as Vector2, C as Color, aA as LinearSRGBColorSpace, aB as SRGBColorSpace, aC as SpotLight, aD as PointLight, aE as DirectionalLight, b as Matrix4, V as Vector3, I as InstancedMesh, Q as Quaternion, d as InstancedBufferAttribute, aF as Object3D, aG as TextureLoader, aH as ImageBitmapLoader, aI as BufferAttribute, aJ as InterleavedBuffer, aK as LinearMipmapLinearFilter, aL as NearestMipmapLinearFilter, aM as LinearMipmapNearestFilter, aN as NearestMipmapNearestFilter, aO as LinearFilter, aP as NearestFilter, aQ as RepeatWrapping, aR as MirroredRepeatWrapping, aS as ClampToEdgeWrapping, aT as PointsMaterial, aU as Material, aV as LineBasicMaterial, aW as MeshStandardMaterial, D as DoubleSide, M as MeshBasicMaterial, aX as PropertyBinding, u as BufferGeometry, aY as SkinnedMesh, n as Mesh, aZ as LineSegments, a_ as Line, a$ as LineLoop, b0 as Points, G as Group, b1 as PerspectiveCamera, b2 as MathUtils, b3 as OrthographicCamera, b4 as Skeleton, b5 as AnimationClip, b6 as Bone, b7 as InterpolateDiscrete, b8 as InterpolateLinear, b9 as InterleavedBufferAttribute, ba as Texture, bb as VectorKeyframeTrack, bc as NumberKeyframeTrack, bd as QuaternionKeyframeTrack, be as ColorManagement, bf as FrontSide, bg as Interpolant, bh as Box3, bi as Sphere, bj as BIRD, bk as BOMB, bl as AnimationMixer, bm as DataTexture, bn as RGBAFormat, bo as HalfFloatType, bp as DataUtils, j as MeshLambertMaterial, bq as MeshDepthMaterial, br as RGBADepthPacking, bs as Vector4, bt as boss3, bu as SKINS, bv as BACK_Y, bw as HU_RELOAD, bx as HU_LEAP, by as HU_MARK, bz as MARK_WIND, bA as HU_TRAPS, bB as HU_BURST, bC as BURST_N, bD as HU_BOLT, bE as BOLT_WIND, bF as TX_STAMP, bG as TX_COINS, bH as FAN_WIND, bI as TX_SEIZE, bJ as CHAIN_TIME, bK as TX_LEAP, bL as LEAP_TIME, bM as TX_STUMBLE, bN as LASER_WARM, bO as THROW_T, bP as KING_WAVE_GAP, bQ as DUAL_T1, bR as BURROW_UNDER, bS as MB_DAZE, bT as MB_SUMMON, bU as MB_ECHO, bV as MB_DROP, bW as MB_SLAM, bX as MB_TOCSIN, bY as MB_RING, bZ as STAMP_DELAY, b_ as STAMP_EVERY, b$ as GRAB_T, c0 as BASH_T, c1 as LUNGE_T, c2 as SPLIT_T, c3 as DUAL_T2, c4 as SWEEP_T, c5 as TOCSIN_GAP_ENRAGED, c6 as TOCSIN_GAP, c7 as RING_GAP_ENRAGED, c8 as RING_GAP, c9 as ENEMY_CAPACITY, ca as Frustum, R as RingGeometry, A as AdditiveBlending, r as SIM_DT, cb as PLAYER_RADIUS, c as DynamicDrawUsage, cc as angleDiff, cd as biomeForFloor } from "./index--IPN1NB8.js";
function toTrianglesDrawMode(geometry, drawMode) {
  if (drawMode === TrianglesDrawMode) {
    console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.");
    return geometry;
  }
  if (drawMode === TriangleFanDrawMode || drawMode === TriangleStripDrawMode) {
    let index = geometry.getIndex();
    if (index === null) {
      const indices = [];
      const position = geometry.getAttribute("position");
      if (position !== void 0) {
        for (let i = 0; i < position.count; i++) {
          indices.push(i);
        }
        geometry.setIndex(indices);
        index = geometry.getIndex();
      } else {
        console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.");
        return geometry;
      }
    }
    const numberOfTriangles = index.count - 2;
    const newIndices = [];
    if (drawMode === TriangleFanDrawMode) {
      for (let i = 1; i <= numberOfTriangles; i++) {
        newIndices.push(index.getX(0));
        newIndices.push(index.getX(i));
        newIndices.push(index.getX(i + 1));
      }
    } else {
      for (let i = 0; i < numberOfTriangles; i++) {
        if (i % 2 === 0) {
          newIndices.push(index.getX(i));
          newIndices.push(index.getX(i + 1));
          newIndices.push(index.getX(i + 2));
        } else {
          newIndices.push(index.getX(i + 2));
          newIndices.push(index.getX(i + 1));
          newIndices.push(index.getX(i));
        }
      }
    }
    if (newIndices.length / 3 !== numberOfTriangles) {
      console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
    }
    const newGeometry = geometry.clone();
    newGeometry.setIndex(newIndices);
    newGeometry.clearGroups();
    return newGeometry;
  } else {
    console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", drawMode);
    return geometry;
  }
}
class GLTFLoader extends Loader {
  constructor(manager) {
    super(manager);
    this.dracoLoader = null;
    this.ktx2Loader = null;
    this.meshoptDecoder = null;
    this.pluginCallbacks = [];
    this.register(function(parser) {
      return new GLTFMaterialsClearcoatExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsDispersionExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFTextureBasisUExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFTextureWebPExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFTextureAVIFExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsSheenExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsTransmissionExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsVolumeExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsIorExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsEmissiveStrengthExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsSpecularExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsIridescenceExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsAnisotropyExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsBumpExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFLightsExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMeshoptCompression(parser);
    });
    this.register(function(parser) {
      return new GLTFMeshGpuInstancing(parser);
    });
  }
  load(url, onLoad, onProgress, onError) {
    const scope = this;
    let resourcePath;
    if (this.resourcePath !== "") {
      resourcePath = this.resourcePath;
    } else if (this.path !== "") {
      const relativeUrl = LoaderUtils.extractUrlBase(url);
      resourcePath = LoaderUtils.resolveURL(relativeUrl, this.path);
    } else {
      resourcePath = LoaderUtils.extractUrlBase(url);
    }
    this.manager.itemStart(url);
    const _onError = function(e) {
      if (onError) {
        onError(e);
      } else {
        console.error(e);
      }
      scope.manager.itemError(url);
      scope.manager.itemEnd(url);
    };
    const loader = new FileLoader(this.manager);
    loader.setPath(this.path);
    loader.setResponseType("arraybuffer");
    loader.setRequestHeader(this.requestHeader);
    loader.setWithCredentials(this.withCredentials);
    loader.load(url, function(data) {
      try {
        scope.parse(data, resourcePath, function(gltf) {
          onLoad(gltf);
          scope.manager.itemEnd(url);
        }, _onError);
      } catch (e) {
        _onError(e);
      }
    }, onProgress, _onError);
  }
  setDRACOLoader(dracoLoader) {
    this.dracoLoader = dracoLoader;
    return this;
  }
  setKTX2Loader(ktx2Loader) {
    this.ktx2Loader = ktx2Loader;
    return this;
  }
  setMeshoptDecoder(meshoptDecoder) {
    this.meshoptDecoder = meshoptDecoder;
    return this;
  }
  register(callback) {
    if (this.pluginCallbacks.indexOf(callback) === -1) {
      this.pluginCallbacks.push(callback);
    }
    return this;
  }
  unregister(callback) {
    if (this.pluginCallbacks.indexOf(callback) !== -1) {
      this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(callback), 1);
    }
    return this;
  }
  parse(data, path, onLoad, onError) {
    let json;
    const extensions = {};
    const plugins = {};
    const textDecoder = new TextDecoder();
    if (typeof data === "string") {
      json = JSON.parse(data);
    } else if (data instanceof ArrayBuffer) {
      const magic = textDecoder.decode(new Uint8Array(data, 0, 4));
      if (magic === BINARY_EXTENSION_HEADER_MAGIC) {
        try {
          extensions[EXTENSIONS.KHR_BINARY_GLTF] = new GLTFBinaryExtension(data);
        } catch (error) {
          if (onError) onError(error);
          return;
        }
        json = JSON.parse(extensions[EXTENSIONS.KHR_BINARY_GLTF].content);
      } else {
        json = JSON.parse(textDecoder.decode(data));
      }
    } else {
      json = data;
    }
    if (json.asset === void 0 || json.asset.version[0] < 2) {
      if (onError) onError(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
      return;
    }
    const parser = new GLTFParser(json, {
      path: path || this.resourcePath || "",
      crossOrigin: this.crossOrigin,
      requestHeader: this.requestHeader,
      manager: this.manager,
      ktx2Loader: this.ktx2Loader,
      meshoptDecoder: this.meshoptDecoder
    });
    parser.fileLoader.setRequestHeader(this.requestHeader);
    for (let i = 0; i < this.pluginCallbacks.length; i++) {
      const plugin = this.pluginCallbacks[i](parser);
      if (!plugin.name) console.error("THREE.GLTFLoader: Invalid plugin found: missing name");
      plugins[plugin.name] = plugin;
      extensions[plugin.name] = true;
    }
    if (json.extensionsUsed) {
      for (let i = 0; i < json.extensionsUsed.length; ++i) {
        const extensionName = json.extensionsUsed[i];
        const extensionsRequired = json.extensionsRequired || [];
        switch (extensionName) {
          case EXTENSIONS.KHR_MATERIALS_UNLIT:
            extensions[extensionName] = new GLTFMaterialsUnlitExtension();
            break;
          case EXTENSIONS.KHR_DRACO_MESH_COMPRESSION:
            extensions[extensionName] = new GLTFDracoMeshCompressionExtension(json, this.dracoLoader);
            break;
          case EXTENSIONS.KHR_TEXTURE_TRANSFORM:
            extensions[extensionName] = new GLTFTextureTransformExtension();
            break;
          case EXTENSIONS.KHR_MESH_QUANTIZATION:
            extensions[extensionName] = new GLTFMeshQuantizationExtension();
            break;
          default:
            if (extensionsRequired.indexOf(extensionName) >= 0 && plugins[extensionName] === void 0) {
              console.warn('THREE.GLTFLoader: Unknown extension "' + extensionName + '".');
            }
        }
      }
    }
    parser.setExtensions(extensions);
    parser.setPlugins(plugins);
    parser.parse(onLoad, onError);
  }
  parseAsync(data, path) {
    const scope = this;
    return new Promise(function(resolve, reject) {
      scope.parse(data, path, resolve, reject);
    });
  }
}
function GLTFRegistry() {
  let objects = {};
  return {
    get: function(key) {
      return objects[key];
    },
    add: function(key, object) {
      objects[key] = object;
    },
    remove: function(key) {
      delete objects[key];
    },
    removeAll: function() {
      objects = {};
    }
  };
}
const EXTENSIONS = {
  KHR_BINARY_GLTF: "KHR_binary_glTF",
  KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
  KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
  KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
  KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
  KHR_MATERIALS_IOR: "KHR_materials_ior",
  KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
  KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
  KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
  KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
  KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
  KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
  KHR_MATERIALS_VOLUME: "KHR_materials_volume",
  KHR_TEXTURE_BASISU: "KHR_texture_basisu",
  KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
  KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
  KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
  EXT_MATERIALS_BUMP: "EXT_materials_bump",
  EXT_TEXTURE_WEBP: "EXT_texture_webp",
  EXT_TEXTURE_AVIF: "EXT_texture_avif",
  EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
  EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing"
};
class GLTFLightsExtension {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_LIGHTS_PUNCTUAL;
    this.cache = { refs: {}, uses: {} };
  }
  _markDefs() {
    const parser = this.parser;
    const nodeDefs = this.parser.json.nodes || [];
    for (let nodeIndex = 0, nodeLength = nodeDefs.length; nodeIndex < nodeLength; nodeIndex++) {
      const nodeDef = nodeDefs[nodeIndex];
      if (nodeDef.extensions && nodeDef.extensions[this.name] && nodeDef.extensions[this.name].light !== void 0) {
        parser._addNodeRef(this.cache, nodeDef.extensions[this.name].light);
      }
    }
  }
  _loadLight(lightIndex) {
    const parser = this.parser;
    const cacheKey = "light:" + lightIndex;
    let dependency = parser.cache.get(cacheKey);
    if (dependency) return dependency;
    const json = parser.json;
    const extensions = json.extensions && json.extensions[this.name] || {};
    const lightDefs = extensions.lights || [];
    const lightDef = lightDefs[lightIndex];
    let lightNode;
    const color = new Color(16777215);
    if (lightDef.color !== void 0) color.setRGB(lightDef.color[0], lightDef.color[1], lightDef.color[2], LinearSRGBColorSpace);
    const range = lightDef.range !== void 0 ? lightDef.range : 0;
    switch (lightDef.type) {
      case "directional":
        lightNode = new DirectionalLight(color);
        lightNode.target.position.set(0, 0, -1);
        lightNode.add(lightNode.target);
        break;
      case "point":
        lightNode = new PointLight(color);
        lightNode.distance = range;
        break;
      case "spot":
        lightNode = new SpotLight(color);
        lightNode.distance = range;
        lightDef.spot = lightDef.spot || {};
        lightDef.spot.innerConeAngle = lightDef.spot.innerConeAngle !== void 0 ? lightDef.spot.innerConeAngle : 0;
        lightDef.spot.outerConeAngle = lightDef.spot.outerConeAngle !== void 0 ? lightDef.spot.outerConeAngle : Math.PI / 4;
        lightNode.angle = lightDef.spot.outerConeAngle;
        lightNode.penumbra = 1 - lightDef.spot.innerConeAngle / lightDef.spot.outerConeAngle;
        lightNode.target.position.set(0, 0, -1);
        lightNode.add(lightNode.target);
        break;
      default:
        throw new Error("THREE.GLTFLoader: Unexpected light type: " + lightDef.type);
    }
    lightNode.position.set(0, 0, 0);
    lightNode.decay = 2;
    assignExtrasToUserData(lightNode, lightDef);
    if (lightDef.intensity !== void 0) lightNode.intensity = lightDef.intensity;
    lightNode.name = parser.createUniqueName(lightDef.name || "light_" + lightIndex);
    dependency = Promise.resolve(lightNode);
    parser.cache.add(cacheKey, dependency);
    return dependency;
  }
  getDependency(type, index) {
    if (type !== "light") return;
    return this._loadLight(index);
  }
  createNodeAttachment(nodeIndex) {
    const self2 = this;
    const parser = this.parser;
    const json = parser.json;
    const nodeDef = json.nodes[nodeIndex];
    const lightDef = nodeDef.extensions && nodeDef.extensions[this.name] || {};
    const lightIndex = lightDef.light;
    if (lightIndex === void 0) return null;
    return this._loadLight(lightIndex).then(function(light) {
      return parser._getNodeRef(self2.cache, lightIndex, light);
    });
  }
}
class GLTFMaterialsUnlitExtension {
  constructor() {
    this.name = EXTENSIONS.KHR_MATERIALS_UNLIT;
  }
  getMaterialType() {
    return MeshBasicMaterial;
  }
  extendParams(materialParams, materialDef, parser) {
    const pending = [];
    materialParams.color = new Color(1, 1, 1);
    materialParams.opacity = 1;
    const metallicRoughness = materialDef.pbrMetallicRoughness;
    if (metallicRoughness) {
      if (Array.isArray(metallicRoughness.baseColorFactor)) {
        const array = metallicRoughness.baseColorFactor;
        materialParams.color.setRGB(array[0], array[1], array[2], LinearSRGBColorSpace);
        materialParams.opacity = array[3];
      }
      if (metallicRoughness.baseColorTexture !== void 0) {
        pending.push(parser.assignTexture(materialParams, "map", metallicRoughness.baseColorTexture, SRGBColorSpace));
      }
    }
    return Promise.all(pending);
  }
}
class GLTFMaterialsEmissiveStrengthExtension {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_EMISSIVE_STRENGTH;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const emissiveStrength = materialDef.extensions[this.name].emissiveStrength;
    if (emissiveStrength !== void 0) {
      materialParams.emissiveIntensity = emissiveStrength;
    }
    return Promise.resolve();
  }
}
class GLTFMaterialsClearcoatExtension {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_CLEARCOAT;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const pending = [];
    const extension = materialDef.extensions[this.name];
    if (extension.clearcoatFactor !== void 0) {
      materialParams.clearcoat = extension.clearcoatFactor;
    }
    if (extension.clearcoatTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "clearcoatMap", extension.clearcoatTexture));
    }
    if (extension.clearcoatRoughnessFactor !== void 0) {
      materialParams.clearcoatRoughness = extension.clearcoatRoughnessFactor;
    }
    if (extension.clearcoatRoughnessTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "clearcoatRoughnessMap", extension.clearcoatRoughnessTexture));
    }
    if (extension.clearcoatNormalTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "clearcoatNormalMap", extension.clearcoatNormalTexture));
      if (extension.clearcoatNormalTexture.scale !== void 0) {
        const scale = extension.clearcoatNormalTexture.scale;
        materialParams.clearcoatNormalScale = new Vector2(scale, scale);
      }
    }
    return Promise.all(pending);
  }
}
class GLTFMaterialsDispersionExtension {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_DISPERSION;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const extension = materialDef.extensions[this.name];
    materialParams.dispersion = extension.dispersion !== void 0 ? extension.dispersion : 0;
    return Promise.resolve();
  }
}
class GLTFMaterialsIridescenceExtension {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_IRIDESCENCE;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const pending = [];
    const extension = materialDef.extensions[this.name];
    if (extension.iridescenceFactor !== void 0) {
      materialParams.iridescence = extension.iridescenceFactor;
    }
    if (extension.iridescenceTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "iridescenceMap", extension.iridescenceTexture));
    }
    if (extension.iridescenceIor !== void 0) {
      materialParams.iridescenceIOR = extension.iridescenceIor;
    }
    if (materialParams.iridescenceThicknessRange === void 0) {
      materialParams.iridescenceThicknessRange = [100, 400];
    }
    if (extension.iridescenceThicknessMinimum !== void 0) {
      materialParams.iridescenceThicknessRange[0] = extension.iridescenceThicknessMinimum;
    }
    if (extension.iridescenceThicknessMaximum !== void 0) {
      materialParams.iridescenceThicknessRange[1] = extension.iridescenceThicknessMaximum;
    }
    if (extension.iridescenceThicknessTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "iridescenceThicknessMap", extension.iridescenceThicknessTexture));
    }
    return Promise.all(pending);
  }
}
class GLTFMaterialsSheenExtension {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_SHEEN;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const pending = [];
    materialParams.sheenColor = new Color(0, 0, 0);
    materialParams.sheenRoughness = 0;
    materialParams.sheen = 1;
    const extension = materialDef.extensions[this.name];
    if (extension.sheenColorFactor !== void 0) {
      const colorFactor = extension.sheenColorFactor;
      materialParams.sheenColor.setRGB(colorFactor[0], colorFactor[1], colorFactor[2], LinearSRGBColorSpace);
    }
    if (extension.sheenRoughnessFactor !== void 0) {
      materialParams.sheenRoughness = extension.sheenRoughnessFactor;
    }
    if (extension.sheenColorTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "sheenColorMap", extension.sheenColorTexture, SRGBColorSpace));
    }
    if (extension.sheenRoughnessTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "sheenRoughnessMap", extension.sheenRoughnessTexture));
    }
    return Promise.all(pending);
  }
}
class GLTFMaterialsTransmissionExtension {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_TRANSMISSION;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const pending = [];
    const extension = materialDef.extensions[this.name];
    if (extension.transmissionFactor !== void 0) {
      materialParams.transmission = extension.transmissionFactor;
    }
    if (extension.transmissionTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "transmissionMap", extension.transmissionTexture));
    }
    return Promise.all(pending);
  }
}
class GLTFMaterialsVolumeExtension {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_VOLUME;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const pending = [];
    const extension = materialDef.extensions[this.name];
    materialParams.thickness = extension.thicknessFactor !== void 0 ? extension.thicknessFactor : 0;
    if (extension.thicknessTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "thicknessMap", extension.thicknessTexture));
    }
    materialParams.attenuationDistance = extension.attenuationDistance || Infinity;
    const colorArray = extension.attenuationColor || [1, 1, 1];
    materialParams.attenuationColor = new Color().setRGB(colorArray[0], colorArray[1], colorArray[2], LinearSRGBColorSpace);
    return Promise.all(pending);
  }
}
class GLTFMaterialsIorExtension {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_IOR;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const extension = materialDef.extensions[this.name];
    materialParams.ior = extension.ior !== void 0 ? extension.ior : 1.5;
    return Promise.resolve();
  }
}
class GLTFMaterialsSpecularExtension {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_SPECULAR;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const pending = [];
    const extension = materialDef.extensions[this.name];
    materialParams.specularIntensity = extension.specularFactor !== void 0 ? extension.specularFactor : 1;
    if (extension.specularTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "specularIntensityMap", extension.specularTexture));
    }
    const colorArray = extension.specularColorFactor || [1, 1, 1];
    materialParams.specularColor = new Color().setRGB(colorArray[0], colorArray[1], colorArray[2], LinearSRGBColorSpace);
    if (extension.specularColorTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "specularColorMap", extension.specularColorTexture, SRGBColorSpace));
    }
    return Promise.all(pending);
  }
}
class GLTFMaterialsBumpExtension {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.EXT_MATERIALS_BUMP;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const pending = [];
    const extension = materialDef.extensions[this.name];
    materialParams.bumpScale = extension.bumpFactor !== void 0 ? extension.bumpFactor : 1;
    if (extension.bumpTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "bumpMap", extension.bumpTexture));
    }
    return Promise.all(pending);
  }
}
class GLTFMaterialsAnisotropyExtension {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_ANISOTROPY;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const pending = [];
    const extension = materialDef.extensions[this.name];
    if (extension.anisotropyStrength !== void 0) {
      materialParams.anisotropy = extension.anisotropyStrength;
    }
    if (extension.anisotropyRotation !== void 0) {
      materialParams.anisotropyRotation = extension.anisotropyRotation;
    }
    if (extension.anisotropyTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "anisotropyMap", extension.anisotropyTexture));
    }
    return Promise.all(pending);
  }
}
class GLTFTextureBasisUExtension {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_TEXTURE_BASISU;
  }
  loadTexture(textureIndex) {
    const parser = this.parser;
    const json = parser.json;
    const textureDef = json.textures[textureIndex];
    if (!textureDef.extensions || !textureDef.extensions[this.name]) {
      return null;
    }
    const extension = textureDef.extensions[this.name];
    const loader = parser.options.ktx2Loader;
    if (!loader) {
      if (json.extensionsRequired && json.extensionsRequired.indexOf(this.name) >= 0) {
        throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
      } else {
        return null;
      }
    }
    return parser.loadTextureImage(textureIndex, extension.source, loader);
  }
}
class GLTFTextureWebPExtension {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.EXT_TEXTURE_WEBP;
    this.isSupported = null;
  }
  loadTexture(textureIndex) {
    const name = this.name;
    const parser = this.parser;
    const json = parser.json;
    const textureDef = json.textures[textureIndex];
    if (!textureDef.extensions || !textureDef.extensions[name]) {
      return null;
    }
    const extension = textureDef.extensions[name];
    const source = json.images[extension.source];
    let loader = parser.textureLoader;
    if (source.uri) {
      const handler = parser.options.manager.getHandler(source.uri);
      if (handler !== null) loader = handler;
    }
    return this.detectSupport().then(function(isSupported) {
      if (isSupported) return parser.loadTextureImage(textureIndex, extension.source, loader);
      if (json.extensionsRequired && json.extensionsRequired.indexOf(name) >= 0) {
        throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");
      }
      return parser.loadTexture(textureIndex);
    });
  }
  detectSupport() {
    if (!this.isSupported) {
      this.isSupported = new Promise(function(resolve) {
        const image = new Image();
        image.src = "data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA";
        image.onload = image.onerror = function() {
          resolve(image.height === 1);
        };
      });
    }
    return this.isSupported;
  }
}
class GLTFTextureAVIFExtension {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.EXT_TEXTURE_AVIF;
    this.isSupported = null;
  }
  loadTexture(textureIndex) {
    const name = this.name;
    const parser = this.parser;
    const json = parser.json;
    const textureDef = json.textures[textureIndex];
    if (!textureDef.extensions || !textureDef.extensions[name]) {
      return null;
    }
    const extension = textureDef.extensions[name];
    const source = json.images[extension.source];
    let loader = parser.textureLoader;
    if (source.uri) {
      const handler = parser.options.manager.getHandler(source.uri);
      if (handler !== null) loader = handler;
    }
    return this.detectSupport().then(function(isSupported) {
      if (isSupported) return parser.loadTextureImage(textureIndex, extension.source, loader);
      if (json.extensionsRequired && json.extensionsRequired.indexOf(name) >= 0) {
        throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");
      }
      return parser.loadTexture(textureIndex);
    });
  }
  detectSupport() {
    if (!this.isSupported) {
      this.isSupported = new Promise(function(resolve) {
        const image = new Image();
        image.src = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=";
        image.onload = image.onerror = function() {
          resolve(image.height === 1);
        };
      });
    }
    return this.isSupported;
  }
}
class GLTFMeshoptCompression {
  constructor(parser) {
    this.name = EXTENSIONS.EXT_MESHOPT_COMPRESSION;
    this.parser = parser;
  }
  loadBufferView(index) {
    const json = this.parser.json;
    const bufferView = json.bufferViews[index];
    if (bufferView.extensions && bufferView.extensions[this.name]) {
      const extensionDef = bufferView.extensions[this.name];
      const buffer = this.parser.getDependency("buffer", extensionDef.buffer);
      const decoder = this.parser.options.meshoptDecoder;
      if (!decoder || !decoder.supported) {
        if (json.extensionsRequired && json.extensionsRequired.indexOf(this.name) >= 0) {
          throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
        } else {
          return null;
        }
      }
      return buffer.then(function(res) {
        const byteOffset = extensionDef.byteOffset || 0;
        const byteLength = extensionDef.byteLength || 0;
        const count = extensionDef.count;
        const stride = extensionDef.byteStride;
        const source = new Uint8Array(res, byteOffset, byteLength);
        if (decoder.decodeGltfBufferAsync) {
          return decoder.decodeGltfBufferAsync(count, stride, source, extensionDef.mode, extensionDef.filter).then(function(res2) {
            return res2.buffer;
          });
        } else {
          return decoder.ready.then(function() {
            const result = new ArrayBuffer(count * stride);
            decoder.decodeGltfBuffer(new Uint8Array(result), count, stride, source, extensionDef.mode, extensionDef.filter);
            return result;
          });
        }
      });
    } else {
      return null;
    }
  }
}
class GLTFMeshGpuInstancing {
  constructor(parser) {
    this.name = EXTENSIONS.EXT_MESH_GPU_INSTANCING;
    this.parser = parser;
  }
  createNodeMesh(nodeIndex) {
    const json = this.parser.json;
    const nodeDef = json.nodes[nodeIndex];
    if (!nodeDef.extensions || !nodeDef.extensions[this.name] || nodeDef.mesh === void 0) {
      return null;
    }
    const meshDef = json.meshes[nodeDef.mesh];
    for (const primitive of meshDef.primitives) {
      if (primitive.mode !== WEBGL_CONSTANTS.TRIANGLES && primitive.mode !== WEBGL_CONSTANTS.TRIANGLE_STRIP && primitive.mode !== WEBGL_CONSTANTS.TRIANGLE_FAN && primitive.mode !== void 0) {
        return null;
      }
    }
    const extensionDef = nodeDef.extensions[this.name];
    const attributesDef = extensionDef.attributes;
    const pending = [];
    const attributes = {};
    for (const key in attributesDef) {
      pending.push(this.parser.getDependency("accessor", attributesDef[key]).then((accessor) => {
        attributes[key] = accessor;
        return attributes[key];
      }));
    }
    if (pending.length < 1) {
      return null;
    }
    pending.push(this.parser.createNodeMesh(nodeIndex));
    return Promise.all(pending).then((results) => {
      const nodeObject = results.pop();
      const meshes = nodeObject.isGroup ? nodeObject.children : [nodeObject];
      const count = results[0].count;
      const instancedMeshes = [];
      for (const mesh of meshes) {
        const m = new Matrix4();
        const p = new Vector3();
        const q = new Quaternion();
        const s = new Vector3(1, 1, 1);
        const instancedMesh = new InstancedMesh(mesh.geometry, mesh.material, count);
        for (let i = 0; i < count; i++) {
          if (attributes.TRANSLATION) {
            p.fromBufferAttribute(attributes.TRANSLATION, i);
          }
          if (attributes.ROTATION) {
            q.fromBufferAttribute(attributes.ROTATION, i);
          }
          if (attributes.SCALE) {
            s.fromBufferAttribute(attributes.SCALE, i);
          }
          instancedMesh.setMatrixAt(i, m.compose(p, q, s));
        }
        for (const attributeName in attributes) {
          if (attributeName === "_COLOR_0") {
            const attr = attributes[attributeName];
            instancedMesh.instanceColor = new InstancedBufferAttribute(attr.array, attr.itemSize, attr.normalized);
          } else if (attributeName !== "TRANSLATION" && attributeName !== "ROTATION" && attributeName !== "SCALE") {
            mesh.geometry.setAttribute(attributeName, attributes[attributeName]);
          }
        }
        Object3D.prototype.copy.call(instancedMesh, mesh);
        this.parser.assignFinalMaterial(instancedMesh);
        instancedMeshes.push(instancedMesh);
      }
      if (nodeObject.isGroup) {
        nodeObject.clear();
        nodeObject.add(...instancedMeshes);
        return nodeObject;
      }
      return instancedMeshes[0];
    });
  }
}
const BINARY_EXTENSION_HEADER_MAGIC = "glTF";
const BINARY_EXTENSION_HEADER_LENGTH = 12;
const BINARY_EXTENSION_CHUNK_TYPES = { JSON: 1313821514, BIN: 5130562 };
class GLTFBinaryExtension {
  constructor(data) {
    this.name = EXTENSIONS.KHR_BINARY_GLTF;
    this.content = null;
    this.body = null;
    const headerView = new DataView(data, 0, BINARY_EXTENSION_HEADER_LENGTH);
    const textDecoder = new TextDecoder();
    this.header = {
      magic: textDecoder.decode(new Uint8Array(data.slice(0, 4))),
      version: headerView.getUint32(4, true),
      length: headerView.getUint32(8, true)
    };
    if (this.header.magic !== BINARY_EXTENSION_HEADER_MAGIC) {
      throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
    } else if (this.header.version < 2) {
      throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
    }
    const chunkContentsLength = this.header.length - BINARY_EXTENSION_HEADER_LENGTH;
    const chunkView = new DataView(data, BINARY_EXTENSION_HEADER_LENGTH);
    let chunkIndex = 0;
    while (chunkIndex < chunkContentsLength) {
      const chunkLength = chunkView.getUint32(chunkIndex, true);
      chunkIndex += 4;
      const chunkType = chunkView.getUint32(chunkIndex, true);
      chunkIndex += 4;
      if (chunkType === BINARY_EXTENSION_CHUNK_TYPES.JSON) {
        const contentArray = new Uint8Array(data, BINARY_EXTENSION_HEADER_LENGTH + chunkIndex, chunkLength);
        this.content = textDecoder.decode(contentArray);
      } else if (chunkType === BINARY_EXTENSION_CHUNK_TYPES.BIN) {
        const byteOffset = BINARY_EXTENSION_HEADER_LENGTH + chunkIndex;
        this.body = data.slice(byteOffset, byteOffset + chunkLength);
      }
      chunkIndex += chunkLength;
    }
    if (this.content === null) {
      throw new Error("THREE.GLTFLoader: JSON content not found.");
    }
  }
}
class GLTFDracoMeshCompressionExtension {
  constructor(json, dracoLoader) {
    if (!dracoLoader) {
      throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
    }
    this.name = EXTENSIONS.KHR_DRACO_MESH_COMPRESSION;
    this.json = json;
    this.dracoLoader = dracoLoader;
    this.dracoLoader.preload();
  }
  decodePrimitive(primitive, parser) {
    const json = this.json;
    const dracoLoader = this.dracoLoader;
    const bufferViewIndex = primitive.extensions[this.name].bufferView;
    const gltfAttributeMap = primitive.extensions[this.name].attributes;
    const threeAttributeMap = {};
    const attributeNormalizedMap = {};
    const attributeTypeMap = {};
    for (const attributeName in gltfAttributeMap) {
      const threeAttributeName = ATTRIBUTES[attributeName] || attributeName.toLowerCase();
      threeAttributeMap[threeAttributeName] = gltfAttributeMap[attributeName];
    }
    for (const attributeName in primitive.attributes) {
      const threeAttributeName = ATTRIBUTES[attributeName] || attributeName.toLowerCase();
      if (gltfAttributeMap[attributeName] !== void 0) {
        const accessorDef = json.accessors[primitive.attributes[attributeName]];
        const componentType = WEBGL_COMPONENT_TYPES[accessorDef.componentType];
        attributeTypeMap[threeAttributeName] = componentType.name;
        attributeNormalizedMap[threeAttributeName] = accessorDef.normalized === true;
      }
    }
    return parser.getDependency("bufferView", bufferViewIndex).then(function(bufferView) {
      return new Promise(function(resolve, reject) {
        dracoLoader.decodeDracoFile(bufferView, function(geometry) {
          for (const attributeName in geometry.attributes) {
            const attribute = geometry.attributes[attributeName];
            const normalized = attributeNormalizedMap[attributeName];
            if (normalized !== void 0) attribute.normalized = normalized;
          }
          resolve(geometry);
        }, threeAttributeMap, attributeTypeMap, LinearSRGBColorSpace, reject);
      });
    });
  }
}
class GLTFTextureTransformExtension {
  constructor() {
    this.name = EXTENSIONS.KHR_TEXTURE_TRANSFORM;
  }
  extendTexture(texture, transform) {
    if ((transform.texCoord === void 0 || transform.texCoord === texture.channel) && transform.offset === void 0 && transform.rotation === void 0 && transform.scale === void 0) {
      return texture;
    }
    texture = texture.clone();
    if (transform.texCoord !== void 0) {
      texture.channel = transform.texCoord;
    }
    if (transform.offset !== void 0) {
      texture.offset.fromArray(transform.offset);
    }
    if (transform.rotation !== void 0) {
      texture.rotation = transform.rotation;
    }
    if (transform.scale !== void 0) {
      texture.repeat.fromArray(transform.scale);
    }
    texture.needsUpdate = true;
    return texture;
  }
}
class GLTFMeshQuantizationExtension {
  constructor() {
    this.name = EXTENSIONS.KHR_MESH_QUANTIZATION;
  }
}
class GLTFCubicSplineInterpolant extends Interpolant {
  constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
    super(parameterPositions, sampleValues, sampleSize, resultBuffer);
  }
  copySampleValue_(index) {
    const result = this.resultBuffer, values = this.sampleValues, valueSize = this.valueSize, offset = index * valueSize * 3 + valueSize;
    for (let i = 0; i !== valueSize; i++) {
      result[i] = values[offset + i];
    }
    return result;
  }
  interpolate_(i1, t0, t, t1) {
    const result = this.resultBuffer;
    const values = this.sampleValues;
    const stride = this.valueSize;
    const stride2 = stride * 2;
    const stride3 = stride * 3;
    const td = t1 - t0;
    const p = (t - t0) / td;
    const pp = p * p;
    const ppp = pp * p;
    const offset1 = i1 * stride3;
    const offset0 = offset1 - stride3;
    const s2 = -2 * ppp + 3 * pp;
    const s3 = ppp - pp;
    const s0 = 1 - s2;
    const s1 = s3 - pp + p;
    for (let i = 0; i !== stride; i++) {
      const p0 = values[offset0 + i + stride];
      const m0 = values[offset0 + i + stride2] * td;
      const p1 = values[offset1 + i + stride];
      const m1 = values[offset1 + i] * td;
      result[i] = s0 * p0 + s1 * m0 + s2 * p1 + s3 * m1;
    }
    return result;
  }
}
const _q = new Quaternion();
class GLTFCubicSplineQuaternionInterpolant extends GLTFCubicSplineInterpolant {
  interpolate_(i1, t0, t, t1) {
    const result = super.interpolate_(i1, t0, t, t1);
    _q.fromArray(result).normalize().toArray(result);
    return result;
  }
}
const WEBGL_CONSTANTS = {
  POINTS: 0,
  LINES: 1,
  LINE_LOOP: 2,
  LINE_STRIP: 3,
  TRIANGLES: 4,
  TRIANGLE_STRIP: 5,
  TRIANGLE_FAN: 6
};
const WEBGL_COMPONENT_TYPES = {
  5120: Int8Array,
  5121: Uint8Array,
  5122: Int16Array,
  5123: Uint16Array,
  5125: Uint32Array,
  5126: Float32Array
};
const WEBGL_FILTERS = {
  9728: NearestFilter,
  9729: LinearFilter,
  9984: NearestMipmapNearestFilter,
  9985: LinearMipmapNearestFilter,
  9986: NearestMipmapLinearFilter,
  9987: LinearMipmapLinearFilter
};
const WEBGL_WRAPPINGS = {
  33071: ClampToEdgeWrapping,
  33648: MirroredRepeatWrapping,
  10497: RepeatWrapping
};
const WEBGL_TYPE_SIZES = {
  "SCALAR": 1,
  "VEC2": 2,
  "VEC3": 3,
  "VEC4": 4,
  "MAT2": 4,
  "MAT3": 9,
  "MAT4": 16
};
const ATTRIBUTES = {
  POSITION: "position",
  NORMAL: "normal",
  TANGENT: "tangent",
  TEXCOORD_0: "uv",
  TEXCOORD_1: "uv1",
  TEXCOORD_2: "uv2",
  TEXCOORD_3: "uv3",
  COLOR_0: "color",
  WEIGHTS_0: "skinWeight",
  JOINTS_0: "skinIndex"
};
const PATH_PROPERTIES = {
  scale: "scale",
  translation: "position",
  rotation: "quaternion",
  weights: "morphTargetInfluences"
};
const INTERPOLATION = {
  CUBICSPLINE: void 0,
  // We use a custom interpolant (GLTFCubicSplineInterpolation) for CUBICSPLINE tracks. Each
  // keyframe track will be initialized with a default interpolation type, then modified.
  LINEAR: InterpolateLinear,
  STEP: InterpolateDiscrete
};
const ALPHA_MODES = {
  OPAQUE: "OPAQUE",
  MASK: "MASK",
  BLEND: "BLEND"
};
function createDefaultMaterial(cache) {
  if (cache["DefaultMaterial"] === void 0) {
    cache["DefaultMaterial"] = new MeshStandardMaterial({
      color: 16777215,
      emissive: 0,
      metalness: 1,
      roughness: 1,
      transparent: false,
      depthTest: true,
      side: FrontSide
    });
  }
  return cache["DefaultMaterial"];
}
function addUnknownExtensionsToUserData(knownExtensions, object, objectDef) {
  for (const name in objectDef.extensions) {
    if (knownExtensions[name] === void 0) {
      object.userData.gltfExtensions = object.userData.gltfExtensions || {};
      object.userData.gltfExtensions[name] = objectDef.extensions[name];
    }
  }
}
function assignExtrasToUserData(object, gltfDef) {
  if (gltfDef.extras !== void 0) {
    if (typeof gltfDef.extras === "object") {
      Object.assign(object.userData, gltfDef.extras);
    } else {
      console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + gltfDef.extras);
    }
  }
}
function addMorphTargets(geometry, targets, parser) {
  let hasMorphPosition = false;
  let hasMorphNormal = false;
  let hasMorphColor = false;
  for (let i = 0, il = targets.length; i < il; i++) {
    const target = targets[i];
    if (target.POSITION !== void 0) hasMorphPosition = true;
    if (target.NORMAL !== void 0) hasMorphNormal = true;
    if (target.COLOR_0 !== void 0) hasMorphColor = true;
    if (hasMorphPosition && hasMorphNormal && hasMorphColor) break;
  }
  if (!hasMorphPosition && !hasMorphNormal && !hasMorphColor) return Promise.resolve(geometry);
  const pendingPositionAccessors = [];
  const pendingNormalAccessors = [];
  const pendingColorAccessors = [];
  for (let i = 0, il = targets.length; i < il; i++) {
    const target = targets[i];
    if (hasMorphPosition) {
      const pendingAccessor = target.POSITION !== void 0 ? parser.getDependency("accessor", target.POSITION) : geometry.attributes.position;
      pendingPositionAccessors.push(pendingAccessor);
    }
    if (hasMorphNormal) {
      const pendingAccessor = target.NORMAL !== void 0 ? parser.getDependency("accessor", target.NORMAL) : geometry.attributes.normal;
      pendingNormalAccessors.push(pendingAccessor);
    }
    if (hasMorphColor) {
      const pendingAccessor = target.COLOR_0 !== void 0 ? parser.getDependency("accessor", target.COLOR_0) : geometry.attributes.color;
      pendingColorAccessors.push(pendingAccessor);
    }
  }
  return Promise.all([
    Promise.all(pendingPositionAccessors),
    Promise.all(pendingNormalAccessors),
    Promise.all(pendingColorAccessors)
  ]).then(function(accessors) {
    const morphPositions = accessors[0];
    const morphNormals = accessors[1];
    const morphColors = accessors[2];
    if (hasMorphPosition) geometry.morphAttributes.position = morphPositions;
    if (hasMorphNormal) geometry.morphAttributes.normal = morphNormals;
    if (hasMorphColor) geometry.morphAttributes.color = morphColors;
    geometry.morphTargetsRelative = true;
    return geometry;
  });
}
function updateMorphTargets(mesh, meshDef) {
  mesh.updateMorphTargets();
  if (meshDef.weights !== void 0) {
    for (let i = 0, il = meshDef.weights.length; i < il; i++) {
      mesh.morphTargetInfluences[i] = meshDef.weights[i];
    }
  }
  if (meshDef.extras && Array.isArray(meshDef.extras.targetNames)) {
    const targetNames = meshDef.extras.targetNames;
    if (mesh.morphTargetInfluences.length === targetNames.length) {
      mesh.morphTargetDictionary = {};
      for (let i = 0, il = targetNames.length; i < il; i++) {
        mesh.morphTargetDictionary[targetNames[i]] = i;
      }
    } else {
      console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
    }
  }
}
function createPrimitiveKey(primitiveDef) {
  let geometryKey;
  const dracoExtension = primitiveDef.extensions && primitiveDef.extensions[EXTENSIONS.KHR_DRACO_MESH_COMPRESSION];
  if (dracoExtension) {
    geometryKey = "draco:" + dracoExtension.bufferView + ":" + dracoExtension.indices + ":" + createAttributesKey(dracoExtension.attributes);
  } else {
    geometryKey = primitiveDef.indices + ":" + createAttributesKey(primitiveDef.attributes) + ":" + primitiveDef.mode;
  }
  if (primitiveDef.targets !== void 0) {
    for (let i = 0, il = primitiveDef.targets.length; i < il; i++) {
      geometryKey += ":" + createAttributesKey(primitiveDef.targets[i]);
    }
  }
  return geometryKey;
}
function createAttributesKey(attributes) {
  let attributesKey = "";
  const keys = Object.keys(attributes).sort();
  for (let i = 0, il = keys.length; i < il; i++) {
    attributesKey += keys[i] + ":" + attributes[keys[i]] + ";";
  }
  return attributesKey;
}
function getNormalizedComponentScale(constructor) {
  switch (constructor) {
    case Int8Array:
      return 1 / 127;
    case Uint8Array:
      return 1 / 255;
    case Int16Array:
      return 1 / 32767;
    case Uint16Array:
      return 1 / 65535;
    default:
      throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
  }
}
function getImageURIMimeType(uri) {
  if (uri.search(/\.jpe?g($|\?)/i) > 0 || uri.search(/^data\:image\/jpeg/) === 0) return "image/jpeg";
  if (uri.search(/\.webp($|\?)/i) > 0 || uri.search(/^data\:image\/webp/) === 0) return "image/webp";
  if (uri.search(/\.ktx2($|\?)/i) > 0 || uri.search(/^data\:image\/ktx2/) === 0) return "image/ktx2";
  return "image/png";
}
const _identityMatrix = new Matrix4();
class GLTFParser {
  constructor(json = {}, options = {}) {
    this.json = json;
    this.extensions = {};
    this.plugins = {};
    this.options = options;
    this.cache = new GLTFRegistry();
    this.associations = /* @__PURE__ */ new Map();
    this.primitiveCache = {};
    this.nodeCache = {};
    this.meshCache = { refs: {}, uses: {} };
    this.cameraCache = { refs: {}, uses: {} };
    this.lightCache = { refs: {}, uses: {} };
    this.sourceCache = {};
    this.textureCache = {};
    this.nodeNamesUsed = {};
    let isSafari = false;
    let safariVersion = -1;
    let isFirefox = false;
    let firefoxVersion = -1;
    if (typeof navigator !== "undefined") {
      const userAgent = navigator.userAgent;
      isSafari = /^((?!chrome|android).)*safari/i.test(userAgent) === true;
      const safariMatch = userAgent.match(/Version\/(\d+)/);
      safariVersion = isSafari && safariMatch ? parseInt(safariMatch[1], 10) : -1;
      isFirefox = userAgent.indexOf("Firefox") > -1;
      firefoxVersion = isFirefox ? userAgent.match(/Firefox\/([0-9]+)\./)[1] : -1;
    }
    if (typeof createImageBitmap === "undefined" || isSafari && safariVersion < 17 || isFirefox && firefoxVersion < 98) {
      this.textureLoader = new TextureLoader(this.options.manager);
    } else {
      this.textureLoader = new ImageBitmapLoader(this.options.manager);
    }
    this.textureLoader.setCrossOrigin(this.options.crossOrigin);
    this.textureLoader.setRequestHeader(this.options.requestHeader);
    this.fileLoader = new FileLoader(this.options.manager);
    this.fileLoader.setResponseType("arraybuffer");
    if (this.options.crossOrigin === "use-credentials") {
      this.fileLoader.setWithCredentials(true);
    }
  }
  setExtensions(extensions) {
    this.extensions = extensions;
  }
  setPlugins(plugins) {
    this.plugins = plugins;
  }
  parse(onLoad, onError) {
    const parser = this;
    const json = this.json;
    const extensions = this.extensions;
    this.cache.removeAll();
    this.nodeCache = {};
    this._invokeAll(function(ext) {
      return ext._markDefs && ext._markDefs();
    });
    Promise.all(this._invokeAll(function(ext) {
      return ext.beforeRoot && ext.beforeRoot();
    })).then(function() {
      return Promise.all([
        parser.getDependencies("scene"),
        parser.getDependencies("animation"),
        parser.getDependencies("camera")
      ]);
    }).then(function(dependencies) {
      const result = {
        scene: dependencies[0][json.scene || 0],
        scenes: dependencies[0],
        animations: dependencies[1],
        cameras: dependencies[2],
        asset: json.asset,
        parser,
        userData: {}
      };
      addUnknownExtensionsToUserData(extensions, result, json);
      assignExtrasToUserData(result, json);
      return Promise.all(parser._invokeAll(function(ext) {
        return ext.afterRoot && ext.afterRoot(result);
      })).then(function() {
        for (const scene of result.scenes) {
          scene.updateMatrixWorld();
        }
        onLoad(result);
      });
    }).catch(onError);
  }
  /**
   * Marks the special nodes/meshes in json for efficient parse.
   */
  _markDefs() {
    const nodeDefs = this.json.nodes || [];
    const skinDefs = this.json.skins || [];
    const meshDefs = this.json.meshes || [];
    for (let skinIndex = 0, skinLength = skinDefs.length; skinIndex < skinLength; skinIndex++) {
      const joints = skinDefs[skinIndex].joints;
      for (let i = 0, il = joints.length; i < il; i++) {
        nodeDefs[joints[i]].isBone = true;
      }
    }
    for (let nodeIndex = 0, nodeLength = nodeDefs.length; nodeIndex < nodeLength; nodeIndex++) {
      const nodeDef = nodeDefs[nodeIndex];
      if (nodeDef.mesh !== void 0) {
        this._addNodeRef(this.meshCache, nodeDef.mesh);
        if (nodeDef.skin !== void 0) {
          meshDefs[nodeDef.mesh].isSkinnedMesh = true;
        }
      }
      if (nodeDef.camera !== void 0) {
        this._addNodeRef(this.cameraCache, nodeDef.camera);
      }
    }
  }
  /**
   * Counts references to shared node / Object3D resources. These resources
   * can be reused, or "instantiated", at multiple nodes in the scene
   * hierarchy. Mesh, Camera, and Light instances are instantiated and must
   * be marked. Non-scenegraph resources (like Materials, Geometries, and
   * Textures) can be reused directly and are not marked here.
   *
   * Example: CesiumMilkTruck sample model reuses "Wheel" meshes.
   */
  _addNodeRef(cache, index) {
    if (index === void 0) return;
    if (cache.refs[index] === void 0) {
      cache.refs[index] = cache.uses[index] = 0;
    }
    cache.refs[index]++;
  }
  /** Returns a reference to a shared resource, cloning it if necessary. */
  _getNodeRef(cache, index, object) {
    if (cache.refs[index] <= 1) return object;
    const ref = object.clone();
    const updateMappings = (original, clone) => {
      const mappings = this.associations.get(original);
      if (mappings != null) {
        this.associations.set(clone, mappings);
      }
      for (const [i, child] of original.children.entries()) {
        updateMappings(child, clone.children[i]);
      }
    };
    updateMappings(object, ref);
    ref.name += "_instance_" + cache.uses[index]++;
    return ref;
  }
  _invokeOne(func) {
    const extensions = Object.values(this.plugins);
    extensions.push(this);
    for (let i = 0; i < extensions.length; i++) {
      const result = func(extensions[i]);
      if (result) return result;
    }
    return null;
  }
  _invokeAll(func) {
    const extensions = Object.values(this.plugins);
    extensions.unshift(this);
    const pending = [];
    for (let i = 0; i < extensions.length; i++) {
      const result = func(extensions[i]);
      if (result) pending.push(result);
    }
    return pending;
  }
  /**
   * Requests the specified dependency asynchronously, with caching.
   * @param {string} type
   * @param {number} index
   * @return {Promise<Object3D|Material|THREE.Texture|AnimationClip|ArrayBuffer|Object>}
   */
  getDependency(type, index) {
    const cacheKey = type + ":" + index;
    let dependency = this.cache.get(cacheKey);
    if (!dependency) {
      switch (type) {
        case "scene":
          dependency = this.loadScene(index);
          break;
        case "node":
          dependency = this._invokeOne(function(ext) {
            return ext.loadNode && ext.loadNode(index);
          });
          break;
        case "mesh":
          dependency = this._invokeOne(function(ext) {
            return ext.loadMesh && ext.loadMesh(index);
          });
          break;
        case "accessor":
          dependency = this.loadAccessor(index);
          break;
        case "bufferView":
          dependency = this._invokeOne(function(ext) {
            return ext.loadBufferView && ext.loadBufferView(index);
          });
          break;
        case "buffer":
          dependency = this.loadBuffer(index);
          break;
        case "material":
          dependency = this._invokeOne(function(ext) {
            return ext.loadMaterial && ext.loadMaterial(index);
          });
          break;
        case "texture":
          dependency = this._invokeOne(function(ext) {
            return ext.loadTexture && ext.loadTexture(index);
          });
          break;
        case "skin":
          dependency = this.loadSkin(index);
          break;
        case "animation":
          dependency = this._invokeOne(function(ext) {
            return ext.loadAnimation && ext.loadAnimation(index);
          });
          break;
        case "camera":
          dependency = this.loadCamera(index);
          break;
        default:
          dependency = this._invokeOne(function(ext) {
            return ext != this && ext.getDependency && ext.getDependency(type, index);
          });
          if (!dependency) {
            throw new Error("Unknown type: " + type);
          }
          break;
      }
      this.cache.add(cacheKey, dependency);
    }
    return dependency;
  }
  /**
   * Requests all dependencies of the specified type asynchronously, with caching.
   * @param {string} type
   * @return {Promise<Array<Object>>}
   */
  getDependencies(type) {
    let dependencies = this.cache.get(type);
    if (!dependencies) {
      const parser = this;
      const defs = this.json[type + (type === "mesh" ? "es" : "s")] || [];
      dependencies = Promise.all(defs.map(function(def, index) {
        return parser.getDependency(type, index);
      }));
      this.cache.add(type, dependencies);
    }
    return dependencies;
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
   * @param {number} bufferIndex
   * @return {Promise<ArrayBuffer>}
   */
  loadBuffer(bufferIndex) {
    const bufferDef = this.json.buffers[bufferIndex];
    const loader = this.fileLoader;
    if (bufferDef.type && bufferDef.type !== "arraybuffer") {
      throw new Error("THREE.GLTFLoader: " + bufferDef.type + " buffer type is not supported.");
    }
    if (bufferDef.uri === void 0 && bufferIndex === 0) {
      return Promise.resolve(this.extensions[EXTENSIONS.KHR_BINARY_GLTF].body);
    }
    const options = this.options;
    return new Promise(function(resolve, reject) {
      loader.load(LoaderUtils.resolveURL(bufferDef.uri, options.path), resolve, void 0, function() {
        reject(new Error('THREE.GLTFLoader: Failed to load buffer "' + bufferDef.uri + '".'));
      });
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
   * @param {number} bufferViewIndex
   * @return {Promise<ArrayBuffer>}
   */
  loadBufferView(bufferViewIndex) {
    const bufferViewDef = this.json.bufferViews[bufferViewIndex];
    return this.getDependency("buffer", bufferViewDef.buffer).then(function(buffer) {
      const byteLength = bufferViewDef.byteLength || 0;
      const byteOffset = bufferViewDef.byteOffset || 0;
      return buffer.slice(byteOffset, byteOffset + byteLength);
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#accessors
   * @param {number} accessorIndex
   * @return {Promise<BufferAttribute|InterleavedBufferAttribute>}
   */
  loadAccessor(accessorIndex) {
    const parser = this;
    const json = this.json;
    const accessorDef = this.json.accessors[accessorIndex];
    if (accessorDef.bufferView === void 0 && accessorDef.sparse === void 0) {
      const itemSize = WEBGL_TYPE_SIZES[accessorDef.type];
      const TypedArray = WEBGL_COMPONENT_TYPES[accessorDef.componentType];
      const normalized = accessorDef.normalized === true;
      const array = new TypedArray(accessorDef.count * itemSize);
      return Promise.resolve(new BufferAttribute(array, itemSize, normalized));
    }
    const pendingBufferViews = [];
    if (accessorDef.bufferView !== void 0) {
      pendingBufferViews.push(this.getDependency("bufferView", accessorDef.bufferView));
    } else {
      pendingBufferViews.push(null);
    }
    if (accessorDef.sparse !== void 0) {
      pendingBufferViews.push(this.getDependency("bufferView", accessorDef.sparse.indices.bufferView));
      pendingBufferViews.push(this.getDependency("bufferView", accessorDef.sparse.values.bufferView));
    }
    return Promise.all(pendingBufferViews).then(function(bufferViews) {
      const bufferView = bufferViews[0];
      const itemSize = WEBGL_TYPE_SIZES[accessorDef.type];
      const TypedArray = WEBGL_COMPONENT_TYPES[accessorDef.componentType];
      const elementBytes = TypedArray.BYTES_PER_ELEMENT;
      const itemBytes = elementBytes * itemSize;
      const byteOffset = accessorDef.byteOffset || 0;
      const byteStride = accessorDef.bufferView !== void 0 ? json.bufferViews[accessorDef.bufferView].byteStride : void 0;
      const normalized = accessorDef.normalized === true;
      let array, bufferAttribute;
      if (byteStride && byteStride !== itemBytes) {
        const ibSlice = Math.floor(byteOffset / byteStride);
        const ibCacheKey = "InterleavedBuffer:" + accessorDef.bufferView + ":" + accessorDef.componentType + ":" + ibSlice + ":" + accessorDef.count;
        let ib = parser.cache.get(ibCacheKey);
        if (!ib) {
          array = new TypedArray(bufferView, ibSlice * byteStride, accessorDef.count * byteStride / elementBytes);
          ib = new InterleavedBuffer(array, byteStride / elementBytes);
          parser.cache.add(ibCacheKey, ib);
        }
        bufferAttribute = new InterleavedBufferAttribute(ib, itemSize, byteOffset % byteStride / elementBytes, normalized);
      } else {
        if (bufferView === null) {
          array = new TypedArray(accessorDef.count * itemSize);
        } else {
          array = new TypedArray(bufferView, byteOffset, accessorDef.count * itemSize);
        }
        bufferAttribute = new BufferAttribute(array, itemSize, normalized);
      }
      if (accessorDef.sparse !== void 0) {
        const itemSizeIndices = WEBGL_TYPE_SIZES.SCALAR;
        const TypedArrayIndices = WEBGL_COMPONENT_TYPES[accessorDef.sparse.indices.componentType];
        const byteOffsetIndices = accessorDef.sparse.indices.byteOffset || 0;
        const byteOffsetValues = accessorDef.sparse.values.byteOffset || 0;
        const sparseIndices = new TypedArrayIndices(bufferViews[1], byteOffsetIndices, accessorDef.sparse.count * itemSizeIndices);
        const sparseValues = new TypedArray(bufferViews[2], byteOffsetValues, accessorDef.sparse.count * itemSize);
        if (bufferView !== null) {
          bufferAttribute = new BufferAttribute(bufferAttribute.array.slice(), bufferAttribute.itemSize, bufferAttribute.normalized);
        }
        bufferAttribute.normalized = false;
        for (let i = 0, il = sparseIndices.length; i < il; i++) {
          const index = sparseIndices[i];
          bufferAttribute.setX(index, sparseValues[i * itemSize]);
          if (itemSize >= 2) bufferAttribute.setY(index, sparseValues[i * itemSize + 1]);
          if (itemSize >= 3) bufferAttribute.setZ(index, sparseValues[i * itemSize + 2]);
          if (itemSize >= 4) bufferAttribute.setW(index, sparseValues[i * itemSize + 3]);
          if (itemSize >= 5) throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
        }
        bufferAttribute.normalized = normalized;
      }
      return bufferAttribute;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#textures
   * @param {number} textureIndex
   * @return {Promise<THREE.Texture|null>}
   */
  loadTexture(textureIndex) {
    const json = this.json;
    const options = this.options;
    const textureDef = json.textures[textureIndex];
    const sourceIndex = textureDef.source;
    const sourceDef = json.images[sourceIndex];
    let loader = this.textureLoader;
    if (sourceDef.uri) {
      const handler = options.manager.getHandler(sourceDef.uri);
      if (handler !== null) loader = handler;
    }
    return this.loadTextureImage(textureIndex, sourceIndex, loader);
  }
  loadTextureImage(textureIndex, sourceIndex, loader) {
    const parser = this;
    const json = this.json;
    const textureDef = json.textures[textureIndex];
    const sourceDef = json.images[sourceIndex];
    const cacheKey = (sourceDef.uri || sourceDef.bufferView) + ":" + textureDef.sampler;
    if (this.textureCache[cacheKey]) {
      return this.textureCache[cacheKey];
    }
    const promise = this.loadImageSource(sourceIndex, loader).then(function(texture) {
      texture.flipY = false;
      texture.name = textureDef.name || sourceDef.name || "";
      if (texture.name === "" && typeof sourceDef.uri === "string" && sourceDef.uri.startsWith("data:image/") === false) {
        texture.name = sourceDef.uri;
      }
      const samplers = json.samplers || {};
      const sampler = samplers[textureDef.sampler] || {};
      texture.magFilter = WEBGL_FILTERS[sampler.magFilter] || LinearFilter;
      texture.minFilter = WEBGL_FILTERS[sampler.minFilter] || LinearMipmapLinearFilter;
      texture.wrapS = WEBGL_WRAPPINGS[sampler.wrapS] || RepeatWrapping;
      texture.wrapT = WEBGL_WRAPPINGS[sampler.wrapT] || RepeatWrapping;
      texture.generateMipmaps = !texture.isCompressedTexture && texture.minFilter !== NearestFilter && texture.minFilter !== LinearFilter;
      parser.associations.set(texture, { textures: textureIndex });
      return texture;
    }).catch(function() {
      return null;
    });
    this.textureCache[cacheKey] = promise;
    return promise;
  }
  loadImageSource(sourceIndex, loader) {
    const parser = this;
    const json = this.json;
    const options = this.options;
    if (this.sourceCache[sourceIndex] !== void 0) {
      return this.sourceCache[sourceIndex].then((texture) => texture.clone());
    }
    const sourceDef = json.images[sourceIndex];
    const URL = self.URL || self.webkitURL;
    let sourceURI = sourceDef.uri || "";
    let isObjectURL = false;
    if (sourceDef.bufferView !== void 0) {
      sourceURI = parser.getDependency("bufferView", sourceDef.bufferView).then(function(bufferView) {
        isObjectURL = true;
        const blob = new Blob([bufferView], { type: sourceDef.mimeType });
        sourceURI = URL.createObjectURL(blob);
        return sourceURI;
      });
    } else if (sourceDef.uri === void 0) {
      throw new Error("THREE.GLTFLoader: Image " + sourceIndex + " is missing URI and bufferView");
    }
    const promise = Promise.resolve(sourceURI).then(function(sourceURI2) {
      return new Promise(function(resolve, reject) {
        let onLoad = resolve;
        if (loader.isImageBitmapLoader === true) {
          onLoad = function(imageBitmap) {
            const texture = new Texture(imageBitmap);
            texture.needsUpdate = true;
            resolve(texture);
          };
        }
        loader.load(LoaderUtils.resolveURL(sourceURI2, options.path), onLoad, void 0, reject);
      });
    }).then(function(texture) {
      if (isObjectURL === true) {
        URL.revokeObjectURL(sourceURI);
      }
      assignExtrasToUserData(texture, sourceDef);
      texture.userData.mimeType = sourceDef.mimeType || getImageURIMimeType(sourceDef.uri);
      return texture;
    }).catch(function(error) {
      console.error("THREE.GLTFLoader: Couldn't load texture", sourceURI);
      throw error;
    });
    this.sourceCache[sourceIndex] = promise;
    return promise;
  }
  /**
   * Asynchronously assigns a texture to the given material parameters.
   * @param {Object} materialParams
   * @param {string} mapName
   * @param {Object} mapDef
   * @return {Promise<Texture>}
   */
  assignTexture(materialParams, mapName, mapDef, colorSpace) {
    const parser = this;
    return this.getDependency("texture", mapDef.index).then(function(texture) {
      if (!texture) return null;
      if (mapDef.texCoord !== void 0 && mapDef.texCoord > 0) {
        texture = texture.clone();
        texture.channel = mapDef.texCoord;
      }
      if (parser.extensions[EXTENSIONS.KHR_TEXTURE_TRANSFORM]) {
        const transform = mapDef.extensions !== void 0 ? mapDef.extensions[EXTENSIONS.KHR_TEXTURE_TRANSFORM] : void 0;
        if (transform) {
          const gltfReference = parser.associations.get(texture);
          texture = parser.extensions[EXTENSIONS.KHR_TEXTURE_TRANSFORM].extendTexture(texture, transform);
          parser.associations.set(texture, gltfReference);
        }
      }
      if (colorSpace !== void 0) {
        texture.colorSpace = colorSpace;
      }
      materialParams[mapName] = texture;
      return texture;
    });
  }
  /**
   * Assigns final material to a Mesh, Line, or Points instance. The instance
   * already has a material (generated from the glTF material options alone)
   * but reuse of the same glTF material may require multiple threejs materials
   * to accommodate different primitive types, defines, etc. New materials will
   * be created if necessary, and reused from a cache.
   * @param  {Object3D} mesh Mesh, Line, or Points instance.
   */
  assignFinalMaterial(mesh) {
    const geometry = mesh.geometry;
    let material = mesh.material;
    const useDerivativeTangents = geometry.attributes.tangent === void 0;
    const useVertexColors = geometry.attributes.color !== void 0;
    const useFlatShading = geometry.attributes.normal === void 0;
    if (mesh.isPoints) {
      const cacheKey = "PointsMaterial:" + material.uuid;
      let pointsMaterial = this.cache.get(cacheKey);
      if (!pointsMaterial) {
        pointsMaterial = new PointsMaterial();
        Material.prototype.copy.call(pointsMaterial, material);
        pointsMaterial.color.copy(material.color);
        pointsMaterial.map = material.map;
        pointsMaterial.sizeAttenuation = false;
        this.cache.add(cacheKey, pointsMaterial);
      }
      material = pointsMaterial;
    } else if (mesh.isLine) {
      const cacheKey = "LineBasicMaterial:" + material.uuid;
      let lineMaterial = this.cache.get(cacheKey);
      if (!lineMaterial) {
        lineMaterial = new LineBasicMaterial();
        Material.prototype.copy.call(lineMaterial, material);
        lineMaterial.color.copy(material.color);
        lineMaterial.map = material.map;
        this.cache.add(cacheKey, lineMaterial);
      }
      material = lineMaterial;
    }
    if (useDerivativeTangents || useVertexColors || useFlatShading) {
      let cacheKey = "ClonedMaterial:" + material.uuid + ":";
      if (useDerivativeTangents) cacheKey += "derivative-tangents:";
      if (useVertexColors) cacheKey += "vertex-colors:";
      if (useFlatShading) cacheKey += "flat-shading:";
      let cachedMaterial = this.cache.get(cacheKey);
      if (!cachedMaterial) {
        cachedMaterial = material.clone();
        if (useVertexColors) cachedMaterial.vertexColors = true;
        if (useFlatShading) cachedMaterial.flatShading = true;
        if (useDerivativeTangents) {
          if (cachedMaterial.normalScale) cachedMaterial.normalScale.y *= -1;
          if (cachedMaterial.clearcoatNormalScale) cachedMaterial.clearcoatNormalScale.y *= -1;
        }
        this.cache.add(cacheKey, cachedMaterial);
        this.associations.set(cachedMaterial, this.associations.get(material));
      }
      material = cachedMaterial;
    }
    mesh.material = material;
  }
  getMaterialType() {
    return MeshStandardMaterial;
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#materials
   * @param {number} materialIndex
   * @return {Promise<Material>}
   */
  loadMaterial(materialIndex) {
    const parser = this;
    const json = this.json;
    const extensions = this.extensions;
    const materialDef = json.materials[materialIndex];
    let materialType;
    const materialParams = {};
    const materialExtensions = materialDef.extensions || {};
    const pending = [];
    if (materialExtensions[EXTENSIONS.KHR_MATERIALS_UNLIT]) {
      const kmuExtension = extensions[EXTENSIONS.KHR_MATERIALS_UNLIT];
      materialType = kmuExtension.getMaterialType();
      pending.push(kmuExtension.extendParams(materialParams, materialDef, parser));
    } else {
      const metallicRoughness = materialDef.pbrMetallicRoughness || {};
      materialParams.color = new Color(1, 1, 1);
      materialParams.opacity = 1;
      if (Array.isArray(metallicRoughness.baseColorFactor)) {
        const array = metallicRoughness.baseColorFactor;
        materialParams.color.setRGB(array[0], array[1], array[2], LinearSRGBColorSpace);
        materialParams.opacity = array[3];
      }
      if (metallicRoughness.baseColorTexture !== void 0) {
        pending.push(parser.assignTexture(materialParams, "map", metallicRoughness.baseColorTexture, SRGBColorSpace));
      }
      materialParams.metalness = metallicRoughness.metallicFactor !== void 0 ? metallicRoughness.metallicFactor : 1;
      materialParams.roughness = metallicRoughness.roughnessFactor !== void 0 ? metallicRoughness.roughnessFactor : 1;
      if (metallicRoughness.metallicRoughnessTexture !== void 0) {
        pending.push(parser.assignTexture(materialParams, "metalnessMap", metallicRoughness.metallicRoughnessTexture));
        pending.push(parser.assignTexture(materialParams, "roughnessMap", metallicRoughness.metallicRoughnessTexture));
      }
      materialType = this._invokeOne(function(ext) {
        return ext.getMaterialType && ext.getMaterialType(materialIndex);
      });
      pending.push(Promise.all(this._invokeAll(function(ext) {
        return ext.extendMaterialParams && ext.extendMaterialParams(materialIndex, materialParams);
      })));
    }
    if (materialDef.doubleSided === true) {
      materialParams.side = DoubleSide;
    }
    const alphaMode = materialDef.alphaMode || ALPHA_MODES.OPAQUE;
    if (alphaMode === ALPHA_MODES.BLEND) {
      materialParams.transparent = true;
      materialParams.depthWrite = false;
    } else {
      materialParams.transparent = false;
      if (alphaMode === ALPHA_MODES.MASK) {
        materialParams.alphaTest = materialDef.alphaCutoff !== void 0 ? materialDef.alphaCutoff : 0.5;
      }
    }
    if (materialDef.normalTexture !== void 0 && materialType !== MeshBasicMaterial) {
      pending.push(parser.assignTexture(materialParams, "normalMap", materialDef.normalTexture));
      materialParams.normalScale = new Vector2(1, 1);
      if (materialDef.normalTexture.scale !== void 0) {
        const scale = materialDef.normalTexture.scale;
        materialParams.normalScale.set(scale, scale);
      }
    }
    if (materialDef.occlusionTexture !== void 0 && materialType !== MeshBasicMaterial) {
      pending.push(parser.assignTexture(materialParams, "aoMap", materialDef.occlusionTexture));
      if (materialDef.occlusionTexture.strength !== void 0) {
        materialParams.aoMapIntensity = materialDef.occlusionTexture.strength;
      }
    }
    if (materialDef.emissiveFactor !== void 0 && materialType !== MeshBasicMaterial) {
      const emissiveFactor = materialDef.emissiveFactor;
      materialParams.emissive = new Color().setRGB(emissiveFactor[0], emissiveFactor[1], emissiveFactor[2], LinearSRGBColorSpace);
    }
    if (materialDef.emissiveTexture !== void 0 && materialType !== MeshBasicMaterial) {
      pending.push(parser.assignTexture(materialParams, "emissiveMap", materialDef.emissiveTexture, SRGBColorSpace));
    }
    return Promise.all(pending).then(function() {
      const material = new materialType(materialParams);
      if (materialDef.name) material.name = materialDef.name;
      assignExtrasToUserData(material, materialDef);
      parser.associations.set(material, { materials: materialIndex });
      if (materialDef.extensions) addUnknownExtensionsToUserData(extensions, material, materialDef);
      return material;
    });
  }
  /** When Object3D instances are targeted by animation, they need unique names. */
  createUniqueName(originalName) {
    const sanitizedName = PropertyBinding.sanitizeNodeName(originalName || "");
    if (sanitizedName in this.nodeNamesUsed) {
      return sanitizedName + "_" + ++this.nodeNamesUsed[sanitizedName];
    } else {
      this.nodeNamesUsed[sanitizedName] = 0;
      return sanitizedName;
    }
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#geometry
   *
   * Creates BufferGeometries from primitives.
   *
   * @param {Array<GLTF.Primitive>} primitives
   * @return {Promise<Array<BufferGeometry>>}
   */
  loadGeometries(primitives) {
    const parser = this;
    const extensions = this.extensions;
    const cache = this.primitiveCache;
    function createDracoPrimitive(primitive) {
      return extensions[EXTENSIONS.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(primitive, parser).then(function(geometry) {
        return addPrimitiveAttributes(geometry, primitive, parser);
      });
    }
    const pending = [];
    for (let i = 0, il = primitives.length; i < il; i++) {
      const primitive = primitives[i];
      const cacheKey = createPrimitiveKey(primitive);
      const cached = cache[cacheKey];
      if (cached) {
        pending.push(cached.promise);
      } else {
        let geometryPromise;
        if (primitive.extensions && primitive.extensions[EXTENSIONS.KHR_DRACO_MESH_COMPRESSION]) {
          geometryPromise = createDracoPrimitive(primitive);
        } else {
          geometryPromise = addPrimitiveAttributes(new BufferGeometry(), primitive, parser);
        }
        cache[cacheKey] = { primitive, promise: geometryPromise };
        pending.push(geometryPromise);
      }
    }
    return Promise.all(pending);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#meshes
   * @param {number} meshIndex
   * @return {Promise<Group|Mesh|SkinnedMesh>}
   */
  loadMesh(meshIndex) {
    const parser = this;
    const json = this.json;
    const extensions = this.extensions;
    const meshDef = json.meshes[meshIndex];
    const primitives = meshDef.primitives;
    const pending = [];
    for (let i = 0, il = primitives.length; i < il; i++) {
      const material = primitives[i].material === void 0 ? createDefaultMaterial(this.cache) : this.getDependency("material", primitives[i].material);
      pending.push(material);
    }
    pending.push(parser.loadGeometries(primitives));
    return Promise.all(pending).then(function(results) {
      const materials = results.slice(0, results.length - 1);
      const geometries = results[results.length - 1];
      const meshes = [];
      for (let i = 0, il = geometries.length; i < il; i++) {
        const geometry = geometries[i];
        const primitive = primitives[i];
        let mesh;
        const material = materials[i];
        if (primitive.mode === WEBGL_CONSTANTS.TRIANGLES || primitive.mode === WEBGL_CONSTANTS.TRIANGLE_STRIP || primitive.mode === WEBGL_CONSTANTS.TRIANGLE_FAN || primitive.mode === void 0) {
          mesh = meshDef.isSkinnedMesh === true ? new SkinnedMesh(geometry, material) : new Mesh(geometry, material);
          if (mesh.isSkinnedMesh === true) {
            mesh.normalizeSkinWeights();
          }
          if (primitive.mode === WEBGL_CONSTANTS.TRIANGLE_STRIP) {
            mesh.geometry = toTrianglesDrawMode(mesh.geometry, TriangleStripDrawMode);
          } else if (primitive.mode === WEBGL_CONSTANTS.TRIANGLE_FAN) {
            mesh.geometry = toTrianglesDrawMode(mesh.geometry, TriangleFanDrawMode);
          }
        } else if (primitive.mode === WEBGL_CONSTANTS.LINES) {
          mesh = new LineSegments(geometry, material);
        } else if (primitive.mode === WEBGL_CONSTANTS.LINE_STRIP) {
          mesh = new Line(geometry, material);
        } else if (primitive.mode === WEBGL_CONSTANTS.LINE_LOOP) {
          mesh = new LineLoop(geometry, material);
        } else if (primitive.mode === WEBGL_CONSTANTS.POINTS) {
          mesh = new Points(geometry, material);
        } else {
          throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + primitive.mode);
        }
        if (Object.keys(mesh.geometry.morphAttributes).length > 0) {
          updateMorphTargets(mesh, meshDef);
        }
        mesh.name = parser.createUniqueName(meshDef.name || "mesh_" + meshIndex);
        assignExtrasToUserData(mesh, meshDef);
        if (primitive.extensions) addUnknownExtensionsToUserData(extensions, mesh, primitive);
        parser.assignFinalMaterial(mesh);
        meshes.push(mesh);
      }
      for (let i = 0, il = meshes.length; i < il; i++) {
        parser.associations.set(meshes[i], {
          meshes: meshIndex,
          primitives: i
        });
      }
      if (meshes.length === 1) {
        if (meshDef.extensions) addUnknownExtensionsToUserData(extensions, meshes[0], meshDef);
        return meshes[0];
      }
      const group = new Group();
      if (meshDef.extensions) addUnknownExtensionsToUserData(extensions, group, meshDef);
      parser.associations.set(group, { meshes: meshIndex });
      for (let i = 0, il = meshes.length; i < il; i++) {
        group.add(meshes[i]);
      }
      return group;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#cameras
   * @param {number} cameraIndex
   * @return {Promise<THREE.Camera>}
   */
  loadCamera(cameraIndex) {
    let camera;
    const cameraDef = this.json.cameras[cameraIndex];
    const params = cameraDef[cameraDef.type];
    if (!params) {
      console.warn("THREE.GLTFLoader: Missing camera parameters.");
      return;
    }
    if (cameraDef.type === "perspective") {
      camera = new PerspectiveCamera(MathUtils.radToDeg(params.yfov), params.aspectRatio || 1, params.znear || 1, params.zfar || 2e6);
    } else if (cameraDef.type === "orthographic") {
      camera = new OrthographicCamera(-params.xmag, params.xmag, params.ymag, -params.ymag, params.znear, params.zfar);
    }
    if (cameraDef.name) camera.name = this.createUniqueName(cameraDef.name);
    assignExtrasToUserData(camera, cameraDef);
    return Promise.resolve(camera);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#skins
   * @param {number} skinIndex
   * @return {Promise<Skeleton>}
   */
  loadSkin(skinIndex) {
    const skinDef = this.json.skins[skinIndex];
    const pending = [];
    for (let i = 0, il = skinDef.joints.length; i < il; i++) {
      pending.push(this._loadNodeShallow(skinDef.joints[i]));
    }
    if (skinDef.inverseBindMatrices !== void 0) {
      pending.push(this.getDependency("accessor", skinDef.inverseBindMatrices));
    } else {
      pending.push(null);
    }
    return Promise.all(pending).then(function(results) {
      const inverseBindMatrices = results.pop();
      const jointNodes = results;
      const bones = [];
      const boneInverses = [];
      for (let i = 0, il = jointNodes.length; i < il; i++) {
        const jointNode = jointNodes[i];
        if (jointNode) {
          bones.push(jointNode);
          const mat = new Matrix4();
          if (inverseBindMatrices !== null) {
            mat.fromArray(inverseBindMatrices.array, i * 16);
          }
          boneInverses.push(mat);
        } else {
          console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', skinDef.joints[i]);
        }
      }
      return new Skeleton(bones, boneInverses);
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#animations
   * @param {number} animationIndex
   * @return {Promise<AnimationClip>}
   */
  loadAnimation(animationIndex) {
    const json = this.json;
    const parser = this;
    const animationDef = json.animations[animationIndex];
    const animationName = animationDef.name ? animationDef.name : "animation_" + animationIndex;
    const pendingNodes = [];
    const pendingInputAccessors = [];
    const pendingOutputAccessors = [];
    const pendingSamplers = [];
    const pendingTargets = [];
    for (let i = 0, il = animationDef.channels.length; i < il; i++) {
      const channel = animationDef.channels[i];
      const sampler = animationDef.samplers[channel.sampler];
      const target = channel.target;
      const name = target.node;
      const input = animationDef.parameters !== void 0 ? animationDef.parameters[sampler.input] : sampler.input;
      const output = animationDef.parameters !== void 0 ? animationDef.parameters[sampler.output] : sampler.output;
      if (target.node === void 0) continue;
      pendingNodes.push(this.getDependency("node", name));
      pendingInputAccessors.push(this.getDependency("accessor", input));
      pendingOutputAccessors.push(this.getDependency("accessor", output));
      pendingSamplers.push(sampler);
      pendingTargets.push(target);
    }
    return Promise.all([
      Promise.all(pendingNodes),
      Promise.all(pendingInputAccessors),
      Promise.all(pendingOutputAccessors),
      Promise.all(pendingSamplers),
      Promise.all(pendingTargets)
    ]).then(function(dependencies) {
      const nodes = dependencies[0];
      const inputAccessors = dependencies[1];
      const outputAccessors = dependencies[2];
      const samplers = dependencies[3];
      const targets = dependencies[4];
      const tracks = [];
      for (let i = 0, il = nodes.length; i < il; i++) {
        const node = nodes[i];
        const inputAccessor = inputAccessors[i];
        const outputAccessor = outputAccessors[i];
        const sampler = samplers[i];
        const target = targets[i];
        if (node === void 0) continue;
        if (node.updateMatrix) {
          node.updateMatrix();
        }
        const createdTracks = parser._createAnimationTracks(node, inputAccessor, outputAccessor, sampler, target);
        if (createdTracks) {
          for (let k = 0; k < createdTracks.length; k++) {
            tracks.push(createdTracks[k]);
          }
        }
      }
      return new AnimationClip(animationName, void 0, tracks);
    });
  }
  createNodeMesh(nodeIndex) {
    const json = this.json;
    const parser = this;
    const nodeDef = json.nodes[nodeIndex];
    if (nodeDef.mesh === void 0) return null;
    return parser.getDependency("mesh", nodeDef.mesh).then(function(mesh) {
      const node = parser._getNodeRef(parser.meshCache, nodeDef.mesh, mesh);
      if (nodeDef.weights !== void 0) {
        node.traverse(function(o) {
          if (!o.isMesh) return;
          for (let i = 0, il = nodeDef.weights.length; i < il; i++) {
            o.morphTargetInfluences[i] = nodeDef.weights[i];
          }
        });
      }
      return node;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#nodes-and-hierarchy
   * @param {number} nodeIndex
   * @return {Promise<Object3D>}
   */
  loadNode(nodeIndex) {
    const json = this.json;
    const parser = this;
    const nodeDef = json.nodes[nodeIndex];
    const nodePending = parser._loadNodeShallow(nodeIndex);
    const childPending = [];
    const childrenDef = nodeDef.children || [];
    for (let i = 0, il = childrenDef.length; i < il; i++) {
      childPending.push(parser.getDependency("node", childrenDef[i]));
    }
    const skeletonPending = nodeDef.skin === void 0 ? Promise.resolve(null) : parser.getDependency("skin", nodeDef.skin);
    return Promise.all([
      nodePending,
      Promise.all(childPending),
      skeletonPending
    ]).then(function(results) {
      const node = results[0];
      const children = results[1];
      const skeleton = results[2];
      if (skeleton !== null) {
        node.traverse(function(mesh) {
          if (!mesh.isSkinnedMesh) return;
          mesh.bind(skeleton, _identityMatrix);
        });
      }
      for (let i = 0, il = children.length; i < il; i++) {
        node.add(children[i]);
      }
      return node;
    });
  }
  // ._loadNodeShallow() parses a single node.
  // skin and child nodes are created and added in .loadNode() (no '_' prefix).
  _loadNodeShallow(nodeIndex) {
    const json = this.json;
    const extensions = this.extensions;
    const parser = this;
    if (this.nodeCache[nodeIndex] !== void 0) {
      return this.nodeCache[nodeIndex];
    }
    const nodeDef = json.nodes[nodeIndex];
    const nodeName = nodeDef.name ? parser.createUniqueName(nodeDef.name) : "";
    const pending = [];
    const meshPromise = parser._invokeOne(function(ext) {
      return ext.createNodeMesh && ext.createNodeMesh(nodeIndex);
    });
    if (meshPromise) {
      pending.push(meshPromise);
    }
    if (nodeDef.camera !== void 0) {
      pending.push(parser.getDependency("camera", nodeDef.camera).then(function(camera) {
        return parser._getNodeRef(parser.cameraCache, nodeDef.camera, camera);
      }));
    }
    parser._invokeAll(function(ext) {
      return ext.createNodeAttachment && ext.createNodeAttachment(nodeIndex);
    }).forEach(function(promise) {
      pending.push(promise);
    });
    this.nodeCache[nodeIndex] = Promise.all(pending).then(function(objects) {
      let node;
      if (nodeDef.isBone === true) {
        node = new Bone();
      } else if (objects.length > 1) {
        node = new Group();
      } else if (objects.length === 1) {
        node = objects[0];
      } else {
        node = new Object3D();
      }
      if (node !== objects[0]) {
        for (let i = 0, il = objects.length; i < il; i++) {
          node.add(objects[i]);
        }
      }
      if (nodeDef.name) {
        node.userData.name = nodeDef.name;
        node.name = nodeName;
      }
      assignExtrasToUserData(node, nodeDef);
      if (nodeDef.extensions) addUnknownExtensionsToUserData(extensions, node, nodeDef);
      if (nodeDef.matrix !== void 0) {
        const matrix = new Matrix4();
        matrix.fromArray(nodeDef.matrix);
        node.applyMatrix4(matrix);
      } else {
        if (nodeDef.translation !== void 0) {
          node.position.fromArray(nodeDef.translation);
        }
        if (nodeDef.rotation !== void 0) {
          node.quaternion.fromArray(nodeDef.rotation);
        }
        if (nodeDef.scale !== void 0) {
          node.scale.fromArray(nodeDef.scale);
        }
      }
      if (!parser.associations.has(node)) {
        parser.associations.set(node, {});
      }
      parser.associations.get(node).nodes = nodeIndex;
      return node;
    });
    return this.nodeCache[nodeIndex];
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#scenes
   * @param {number} sceneIndex
   * @return {Promise<Group>}
   */
  loadScene(sceneIndex) {
    const extensions = this.extensions;
    const sceneDef = this.json.scenes[sceneIndex];
    const parser = this;
    const scene = new Group();
    if (sceneDef.name) scene.name = parser.createUniqueName(sceneDef.name);
    assignExtrasToUserData(scene, sceneDef);
    if (sceneDef.extensions) addUnknownExtensionsToUserData(extensions, scene, sceneDef);
    const nodeIds = sceneDef.nodes || [];
    const pending = [];
    for (let i = 0, il = nodeIds.length; i < il; i++) {
      pending.push(parser.getDependency("node", nodeIds[i]));
    }
    return Promise.all(pending).then(function(nodes) {
      for (let i = 0, il = nodes.length; i < il; i++) {
        scene.add(nodes[i]);
      }
      const reduceAssociations = (node) => {
        const reducedAssociations = /* @__PURE__ */ new Map();
        for (const [key, value] of parser.associations) {
          if (key instanceof Material || key instanceof Texture) {
            reducedAssociations.set(key, value);
          }
        }
        node.traverse((node2) => {
          const mappings = parser.associations.get(node2);
          if (mappings != null) {
            reducedAssociations.set(node2, mappings);
          }
        });
        return reducedAssociations;
      };
      parser.associations = reduceAssociations(scene);
      return scene;
    });
  }
  _createAnimationTracks(node, inputAccessor, outputAccessor, sampler, target) {
    const tracks = [];
    const targetName = node.name ? node.name : node.uuid;
    const targetNames = [];
    if (PATH_PROPERTIES[target.path] === PATH_PROPERTIES.weights) {
      node.traverse(function(object) {
        if (object.morphTargetInfluences) {
          targetNames.push(object.name ? object.name : object.uuid);
        }
      });
    } else {
      targetNames.push(targetName);
    }
    let TypedKeyframeTrack;
    switch (PATH_PROPERTIES[target.path]) {
      case PATH_PROPERTIES.weights:
        TypedKeyframeTrack = NumberKeyframeTrack;
        break;
      case PATH_PROPERTIES.rotation:
        TypedKeyframeTrack = QuaternionKeyframeTrack;
        break;
      case PATH_PROPERTIES.position:
      case PATH_PROPERTIES.scale:
        TypedKeyframeTrack = VectorKeyframeTrack;
        break;
      default:
        switch (outputAccessor.itemSize) {
          case 1:
            TypedKeyframeTrack = NumberKeyframeTrack;
            break;
          case 2:
          case 3:
          default:
            TypedKeyframeTrack = VectorKeyframeTrack;
            break;
        }
        break;
    }
    const interpolation = sampler.interpolation !== void 0 ? INTERPOLATION[sampler.interpolation] : InterpolateLinear;
    const outputArray = this._getArrayFromAccessor(outputAccessor);
    for (let j = 0, jl = targetNames.length; j < jl; j++) {
      const track = new TypedKeyframeTrack(
        targetNames[j] + "." + PATH_PROPERTIES[target.path],
        inputAccessor.array,
        outputArray,
        interpolation
      );
      if (sampler.interpolation === "CUBICSPLINE") {
        this._createCubicSplineTrackInterpolant(track);
      }
      tracks.push(track);
    }
    return tracks;
  }
  _getArrayFromAccessor(accessor) {
    let outputArray = accessor.array;
    if (accessor.normalized) {
      const scale = getNormalizedComponentScale(outputArray.constructor);
      const scaled = new Float32Array(outputArray.length);
      for (let j = 0, jl = outputArray.length; j < jl; j++) {
        scaled[j] = outputArray[j] * scale;
      }
      outputArray = scaled;
    }
    return outputArray;
  }
  _createCubicSplineTrackInterpolant(track) {
    track.createInterpolant = function InterpolantFactoryMethodGLTFCubicSpline(result) {
      const interpolantType = this instanceof QuaternionKeyframeTrack ? GLTFCubicSplineQuaternionInterpolant : GLTFCubicSplineInterpolant;
      return new interpolantType(this.times, this.values, this.getValueSize() / 3, result);
    };
    track.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = true;
  }
}
function computeBounds(geometry, primitiveDef, parser) {
  const attributes = primitiveDef.attributes;
  const box = new Box3();
  if (attributes.POSITION !== void 0) {
    const accessor = parser.json.accessors[attributes.POSITION];
    const min = accessor.min;
    const max = accessor.max;
    if (min !== void 0 && max !== void 0) {
      box.set(
        new Vector3(min[0], min[1], min[2]),
        new Vector3(max[0], max[1], max[2])
      );
      if (accessor.normalized) {
        const boxScale = getNormalizedComponentScale(WEBGL_COMPONENT_TYPES[accessor.componentType]);
        box.min.multiplyScalar(boxScale);
        box.max.multiplyScalar(boxScale);
      }
    } else {
      console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
      return;
    }
  } else {
    return;
  }
  const targets = primitiveDef.targets;
  if (targets !== void 0) {
    const maxDisplacement = new Vector3();
    const vector = new Vector3();
    for (let i = 0, il = targets.length; i < il; i++) {
      const target = targets[i];
      if (target.POSITION !== void 0) {
        const accessor = parser.json.accessors[target.POSITION];
        const min = accessor.min;
        const max = accessor.max;
        if (min !== void 0 && max !== void 0) {
          vector.setX(Math.max(Math.abs(min[0]), Math.abs(max[0])));
          vector.setY(Math.max(Math.abs(min[1]), Math.abs(max[1])));
          vector.setZ(Math.max(Math.abs(min[2]), Math.abs(max[2])));
          if (accessor.normalized) {
            const boxScale = getNormalizedComponentScale(WEBGL_COMPONENT_TYPES[accessor.componentType]);
            vector.multiplyScalar(boxScale);
          }
          maxDisplacement.max(vector);
        } else {
          console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
        }
      }
    }
    box.expandByVector(maxDisplacement);
  }
  geometry.boundingBox = box;
  const sphere = new Sphere();
  box.getCenter(sphere.center);
  sphere.radius = box.min.distanceTo(box.max) / 2;
  geometry.boundingSphere = sphere;
}
function addPrimitiveAttributes(geometry, primitiveDef, parser) {
  const attributes = primitiveDef.attributes;
  const pending = [];
  function assignAttributeAccessor(accessorIndex, attributeName) {
    return parser.getDependency("accessor", accessorIndex).then(function(accessor) {
      geometry.setAttribute(attributeName, accessor);
    });
  }
  for (const gltfAttributeName in attributes) {
    const threeAttributeName = ATTRIBUTES[gltfAttributeName] || gltfAttributeName.toLowerCase();
    if (threeAttributeName in geometry.attributes) continue;
    pending.push(assignAttributeAccessor(attributes[gltfAttributeName], threeAttributeName));
  }
  if (primitiveDef.indices !== void 0 && !geometry.index) {
    const accessor = parser.getDependency("accessor", primitiveDef.indices).then(function(accessor2) {
      geometry.setIndex(accessor2);
    });
    pending.push(accessor);
  }
  if (ColorManagement.workingColorSpace !== LinearSRGBColorSpace && "COLOR_0" in attributes) {
    console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ColorManagement.workingColorSpace}" not supported.`);
  }
  assignExtrasToUserData(geometry, primitiveDef);
  computeBounds(geometry, primitiveDef, parser);
  return Promise.all(pending).then(function() {
    return primitiveDef.targets !== void 0 ? addMorphTargets(geometry, primitiveDef.targets, parser) : geometry;
  });
}
const CHARS_BASE = "chars/";
const charUrl = (id) => `${CHARS_BASE}${id}.bin`;
const CHARS = {
  // heroes
  zhaba: { h: 2.8, walk: { clip: "run", speed: 4.2 }, run: { clip: "sprint", speed: 5.5 }, bound: { clip: "bound", speed: 7.3 } },
  salamandra: { h: 2.92, walk: { clip: "run", speed: 4 }, run: { clip: "sprint", speed: 5.4 }, bound: { clip: "bound", speed: 7.4 } },
  silach: { h: 3.29, walk: { clip: "run", speed: 3.6 }, run: { clip: "sprint", speed: 5 } },
  luchnik: { h: 3.12, walk: { clip: "run", speed: 9 }, run: { clip: "sprint", speed: 11.1 } },
  nindzya: { h: 2.46, walk: { clip: "run", speed: 10.3 }, run: { clip: "sprint", speed: 12.1 } },
  // mobs
  skelet: { h: 2.79, walk: { clip: "walk", speed: 0.89 }, run: { clip: "run", speed: 1.6 } },
  bochka: { h: 2.38, walk: { clip: "walk", speed: 0.98 }, run: { clip: "run", speed: 2.06 }, maxRate: 4.5 },
  piranya: { h: 2.98, walk: { clip: "walk", speed: 1.51 }, run: { clip: "run", speed: 2.57 } },
  yabloko: { h: 2.22, walk: { clip: "walk", speed: 2.34 }, run: { clip: "run", speed: 3.2 } },
  glaz: { h: 1.81, walk: { clip: "walk", speed: 1.6 }, run: { clip: "run", speed: 2.7 } },
  zver: { h: 2.08, walk: { clip: "walk", speed: 1.02 }, run: { clip: "run", speed: 1.4 } },
  // the comments give the moments of their clips (s)
  /** Rolls and bursts: charge_up 1.1, roll 6.54 m/s, explode flash 0.50 (stop within its first 0.17), hit, death. */
  bomba: { h: 2.17, walk: { clip: "walk", speed: 1.6 }, run: { clip: "run", speed: 3 } },
  /** Knee-high pack: attack lands 0.50, reach 1.3 m; stumble 0.6. Never without a clip, start the run at a random phase. */
  bashmak: { h: 1.11, walk: { clip: "run", speed: 7 } },
  /** Speeds the others up: play 2.0 loops (from 0.10), wind_up 1.5 loops (helpless). */
  ulitka: { h: 2.57, walk: { clip: "walk", speed: 2 } },
  /** Flies, body at 2.6 m, root on the ground: aim 0.6, dive 0.33 lands 0.267, stuck 0.8 loops, pull_out 0.7. */
  ptica: { h: 3.47, walk: { clip: "run", speed: 8 } },
  /** Splits: attack lands 0.65 (reach 3.4 / 1.75 / 1.1 m), split lets the smaller ones out at 0.45, spawn 0.5. */
  matreshka: { h: 2.45, walk: { clip: "walk", speed: 2.61 } },
  matreshka_m: { h: 1.58, walk: { clip: "walk", speed: 2.65 } },
  matreshka_s: { h: 0.91, walk: { clip: "walk", speed: 2.53 } },
  // elites
  kobra: { h: 3.8, walk: { clip: "walk", speed: 1.8 }, maxRate: 4 },
  begemot: { h: 3.59, walk: { clip: "walk", speed: 1.06 }, run: { clip: "run", speed: 1.69 } },
  motylek: { h: 3.83, walk: { clip: "walk", speed: 1.7 }, run: { clip: "run", speed: 2.6 } },
  // bosses
  golem: { h: 8, walk: { clip: "walk", speed: 0.97 }, run: { clip: "run", speed: 1.45 } },
  kazino: { h: 8.2, walk: { clip: "walk", speed: 1.33 }, run: { clip: "run", speed: 2.06 }, maxRate: 4 }
};
const MOBS = {
  // ---- floor 1
  /** Fodder. The fastest and cheapest model: the horde is mostly this one. Its blow is a pirouette. */
  goblin: { char: "yabloko", height: 1.45, contact: { clip: "attack", hit: 0.5, wind: 0.45 }, trail: { r: 1.75, y: 1.15, from: 0.42, to: 0.72, color: 16767392 } },
  /** Casts the lure of the rod: it lands in the clip when the stone leaves. */
  goblinSlinger: { char: "glaz", height: 1.35, state: { 1: { clip: "lure", hit: 0.44, from: 0.1, time: 0.4 } } },
  /** Paws the ground, then runs the hero down. */
  hollowArmor: { char: "zver", height: 2.2, contact: { clip: "attack", hit: 0.5, wind: 0.35 }, state: { 1: { clip: "attack", hit: 0.3, time: 0.6 } }, loop: { 2: { clip: "charge", speed: 6 } } },
  /** The keg: raises the mug and bursts when it would come down. */
  powderImp: { char: "bochka", height: 1.3, state: { 1: { clip: "attack", hit: 0.7, time: 0.8 } } },
  stormBird: null,
  // no flying model
  // ---- relics mode only: numbers in data/relics/foesNew/bombBird.ts
  /** Lights up, rolls, brakes and bursts. The fire of the clip is 2.2 m wide in the model; swollen by 1.6 it fills the 2.5 m of the circle. */
  bomba: {
    char: "bomba",
    height: 1.5,
    state: { 1: { clip: "charge_up", hit: BOMB.charge - 1e-3, time: BOMB.charge }, 3: { clip: "explode", hit: BOMB.blast, time: BOMB.blast, cut: true } },
    loop: { 2: { clip: "roll", speed: BOMB.roll, cut: true } },
    burst: { st: 3, clip: "explode", at: BOMB.blast, grow: 1.6 }
  },
  /** Hangs in the air, the lamp lights the mark, dives into it and sticks. */
  ptica: {
    char: "ptica",
    height: 3.47 * BIRD.scale,
    state: { 1: { clip: "aim", hit: BIRD.aim - 1e-3, time: BIRD.aim }, 2: { clip: "dive", hit: BIRD.dive, time: BIRD.dive, cut: true }, 4: { clip: "pull_out", hit: BIRD.pullOut - 1e-3, time: BIRD.pullOut, cut: true } },
    loop: { 3: { clip: "stuck", speed: 0, cut: true } },
    deathFrom: { 3: 0.85 }
  },
  // ---- floor 2
  /** A fin sticks out of the ground, then the jaws. */
  snapPlant: { char: "piranya", height: 2.1, dig: { 0: 0.66, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 1.15 }, state: { 3: { clip: "bite", hit: 0.47, time: 0.6 } }, hold: { 5: { clip: "bite", at: 0.62, sway: 0.05 } }, lunge: { st: 4, m: 0.7, time: 0.25 } },
  /** Hammer and a door for a shield: the shield that stops blows from the front. */
  blightKnight: {
    char: "skelet",
    height: 2.45,
    state: { 1: { clip: "attack", hit: 0.7, from: 0.1, time: 0.5 }, 3: { clip: "attack", hit: 0.7, from: 0.32, time: 0.42 }, 5: { clip: "attack", hit: 0.7, from: 0.1, time: 0.62 } },
    hold: { 6: { clip: "attack", at: 0.84, sway: 0.03 } }
  },
  /** Spreads the wings for the healing pulse, stabs with the staff for the roots. */
  rootShaman: { char: "motylek", height: 3.2, state: { 1: { clip: "cast", hit: 0.45, time: 0.9 }, 2: { clip: "attack", hit: 0.56, from: 0.12, time: 0.35 } } },
  sporeWalker: null,
  // nothing fits a walking puffball that lobs spores
  swarmBeetle: null,
  // knee-high packs: too small for a character
  // ---- both floors, relics mode only (core/relics/foes/snail.ts)
  bashmak: { char: "bashmak", height: 1, state: { 1: { clip: "attack", hit: 0.5, time: 0.5 }, 3: { clip: "stumble", hit: 0.6, time: 0.6 } } },
  ulitka: { char: "ulitka", height: 2.1, beat: { 1: "play", 2: "wind_up" } },
  /** The shell opens at its own speed: the smaller ones come out at 0.45 s of the clip. */
  matreshka: { char: "matreshka", height: 2.4, state: { 1: { clip: "attack", hit: 0.65, time: 0.65 } }, birth: "spawn", end: { clip: "split", rate: 1 } },
  matreshka_m: { char: "matreshka_m", height: 1.55, state: { 1: { clip: "attack", hit: 0.65, time: 0.65 } }, birth: "spawn", end: { clip: "split", rate: 1 } },
  matreshka_s: { char: "matreshka_s", height: 0.9, state: { 1: { clip: "attack", hit: 0.65, time: 0.65 } }, birth: "spawn" },
  // ---- «Конец времён»
  clockEater: null,
  ashKnight: null,
  doomHerald: null
};
const BOSSES = {
  bellRinger: { char: "begemot", scale: 1.2 },
  // carries the bell; 4.3 m
  taxCollector: { char: "kazino", scale: 0.52 },
  // lives on coins; 4.3 m, grows with every coin like before
  stalker: { char: "kobra", scale: 0.98 },
  // 3.7 m
  lastKing: { char: "golem", scale: 1.5 },
  // crowned; 12 m
  broodMother: null
  // the hero climbs her leg and stands on her back: a two-legged model would break that
};
const HEROES = {
  wanderer: { char: "zhaba", height: 1.85, attack: { clip: "attack", hit: 0.36 }, spinAt: 0.45, slam: { clip: "slam", hit: 0.76 }, legs: /^(root|hips|thigh|shin|foot|toe)/ },
  /** The arrow leaves the string at 0.333, the five of the hop at 0.50 (the jump of the clip is taken out: the game jumps). */
  archer: {
    char: "luchnik",
    height: 2,
    attack: { clip: "attack", hit: 0.333, lead: 0.03, rate: 1.2 },
    special: { clip: "special", hit: 0.5, lead: 0.05, rate: 0.9, full: true },
    dash: { clip: "dash", from: 0.06, to: 0.27 },
    draw: 0.24,
    twist: ["chest", "arrow", "fan0", "fan1", "fan2", "fan3"],
    legs: /^(root|hips|thigh|shin|foot|toe|tail|flap)/
  },
  mage: { char: "salamandra", height: 1.95, attack: { clip: "attack", hit: 0.4 }, special: { clip: "cast", hit: 0.88, lead: 0.16, rate: 1.3 }, twist: ["chest"], legs: /^(root|hips|thigh|shin|foot|toe|t\d)/ },
  /** Sword at 0.167, kunai at 0.20, the blow after the kunai at 0.25. */
  ninja: {
    char: "nindzya",
    height: 1.75,
    attack: { clip: "attack", hit: 0.167, lead: 0.05, rate: 1.3 },
    special: { clip: "special", hit: 0.2, lead: 0.05, rate: 1.1 },
    dash: { clip: "dash", from: 0.045, to: 0.2 },
    blink: { clip: "blink", hit: 0.25, lead: 0.1, rate: 1.15, full: true },
    legs: /^(root|hips|thigh|shin|foot|sk[FLR]$|t\d)/
  }
  // Ready for the executioner (public-relics/chars/silach.bin), not a hero of this mode yet:
  // executioner: { char: 'silach', height: 2.2, attack: { clip: 'attack', hit: 0.47 }, slam: { clip: 'slam', hit: 0.8 }, legs: /^(root|hips|thigh|shin|foot)/ },
};
function charsFor(biome) {
  const mobs = biome === "forest" ? ["snapPlant", "blightKnight", "rootShaman", "ptica"] : ["goblin", "goblinSlinger", "hollowArmor", "powderImp", "bomba", "ptica"];
  mobs.push("bashmak", "ulitka", "matreshka", "matreshka_m", "matreshka_s");
  const bosses = biome === "forest" ? ["stalker", "taxCollector"] : ["bellRinger", "taxCollector", "lastKing"];
  return [...new Set([...mobs.map((m) => MOBS[m]?.char), ...bosses.map((b) => BOSSES[b]?.char)].filter((c) => !!c))];
}
const BAKE_FPS = 30;
async function parseChar(id, raw) {
  let buf = raw;
  const b = new Uint8Array(raw, 0, 2);
  if (b[0] === 31 && b[1] === 139) buf = await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  const g = await new GLTFLoader().parseAsync(buf, "");
  const lods = [];
  g.scene.traverse((o) => {
    const m = /^lod(\d)$/.exec(o.name);
    if (m && o.isMesh) lods[+m[1]] = o.geometry;
  });
  if (!lods[0]) throw new Error(`${id}: no lod0 in the file`);
  return { id, scene: g.scene, clips: new Map(g.animations.map((a) => [a.name, a])), lods };
}
async function loadChar(id) {
  const r = await fetch(charUrl(id));
  if (!r.ok) throw new Error(`${charUrl(id)}: ${r.status}`);
  return parseChar(id, await r.arrayBuffer());
}
function bakeChar(a, names) {
  let sk = null;
  a.scene.traverse((o) => {
    if (!sk && o.isSkinnedMesh) sk = o;
  });
  const S2 = sk.skeleton, bones = S2.bones.length;
  const clips = /* @__PURE__ */ new Map();
  let rows = 0;
  for (const n of new Set(names)) {
    const c = a.clips.get(n);
    if (!c) throw new Error(`${a.id}: no clip ${n}`);
    const k = Math.max(2, Math.round(c.duration * BAKE_FPS) + 1);
    clips.set(n, { row: rows, n: k, dur: c.duration });
    rows += k;
  }
  const W = bones * 3, data = new Uint16Array(W * rows * 4), mx = new AnimationMixer(a.scene), m = new Matrix4(), half = DataUtils.toHalfFloat;
  for (const [n, c] of clips) {
    const act = mx.clipAction(a.clips.get(n));
    act.play();
    for (let f2 = 0; f2 < c.n; f2++) {
      act.time = Math.min(c.dur - 1e-5, f2 / (c.n - 1) * c.dur);
      mx.update(0);
      a.scene.updateMatrixWorld(true);
      for (let b = 0; b < bones; b++) {
        m.multiplyMatrices(S2.bones[b].matrixWorld, S2.boneInverses[b]);
        const e = m.elements, o = ((c.row + f2) * W + b * 3) * 4;
        for (let r = 0; r < 3; r++) {
          const sg = r === 1 ? 1 : -1;
          for (let q = 0; q < 4; q++) data[o + r * 4 + q] = half(sg * e[q * 4 + r]);
        }
      }
    }
    act.stop();
  }
  mx.uncacheRoot(a.scene);
  const tex = new DataTexture(data, W, rows, RGBAFormat, HalfFloatType);
  tex.minFilter = tex.magFilter = NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return { bones, rows, tex, clips };
}
const PARS = (
  /* glsl */
  `
attribute vec4 _color;
varying vec3 vCharCol;
varying float vGlow;
vec3 charLin(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
`
);
const BONES = (
  /* glsl */
  `
attribute vec4 skinIndex;
attribute vec4 skinWeight;
attribute vec4 aAnim; // row A, row B, mix, visible part
uniform highp sampler2D uBones;
vec3 boneAt(vec4 p, float b, float row) {
  ivec2 c = ivec2(int(b + 0.5) * 3, int(row + 0.5));
  return vec3(dot(texelFetch(uBones, c, 0), p), dot(texelFetch(uBones, c + ivec2(1, 0), 0), p), dot(texelFetch(uBones, c + ivec2(2, 0), 0), p));
}
vec3 charSkin(vec3 v) {
  vec4 p = vec4(v, 1.0);
#ifdef CHAR_FAR
  return boneAt(p, skinIndex.x, aAnim.z < 0.5 ? aAnim.x : aAnim.y);
#else
  vec3 a = boneAt(p, skinIndex.x, aAnim.x), b = boneAt(p, skinIndex.x, aAnim.y);
  if (skinWeight.y > 0.0) { a = mix(a, boneAt(p, skinIndex.y, aAnim.x), skinWeight.y); b = mix(b, boneAt(p, skinIndex.y, aAnim.y), skinWeight.y); }
  return mix(a, b, aAnim.z);
#endif
}
`
);
const DOTS = (
  /* glsl */
  `
void charDots(float part) {
  if (part > 0.99) return;
  ivec2 p = ivec2(gl_FragCoord.xy) & 3;
  int b = ((p.x ^ p.y) & 1) * 8 + (p.y & 1) * 4 + (((p.x ^ p.y) >> 1) & 1) * 2 + ((p.y >> 1) & 1);
  if (part * 16.0 < float(b) + 0.5) discard;
}
`
);
function patch(m, bones, far, depth) {
  m.onBeforeCompile = (s) => {
    let v = s.vertexShader, f2 = s.fragmentShader;
    if (bones) {
      s.uniforms.uBones = { value: bones };
      v = v.replace("#include <common>", `#include <common>
${far ? "#define CHAR_FAR\n" : ""}${BONES}`).replace("#include <begin_vertex>", "vec3 transformed = charSkin(position);");
    }
    if (!depth) {
      v = v.replace("#include <common>", `#include <common>
${PARS}`).replace("#include <color_vertex>", "#include <color_vertex>\nvCharCol = charLin(_color.rgb) * 1.2; vGlow = _color.a;" + (bones ? "\nvSeen = aAnim.w;" : ""));
      v = v.replace("#include <common>", `#include <common>
${bones ? "varying float vSeen;" : ""}`);
      f2 = f2.replace("#include <common>", "#include <common>\nvarying vec3 vCharCol;\nvarying float vGlow;\n" + (bones ? `varying float vSeen;
${DOTS}` : "")).replace("#include <color_fragment>", `#include <color_fragment>
${bones ? "charDots(vSeen);\n" : ""}diffuseColor.rgb *= vCharCol;`).replace("#include <opaque_fragment>", `outgoingLight = mix(outgoingLight, diffuseColor.rgb * 1.25, vGlow);
${bones ? "outgoingLight += max(vColor - 1.0, 0.0) * 0.16;\n" : ""}#include <opaque_fragment>`);
    }
    s.vertexShader = v;
    s.fragmentShader = f2;
  };
  m.customProgramCacheKey = () => `char${bones ? far ? "-far" : "-crowd" : ""}`;
}
function glow(m, e) {
  m.emissive.copy(e).multiplyScalar(0.2);
  m.color.setRGB(1 + e.r * 2, 1 + e.g * 2, 1 + e.b * 2);
}
function actorMaterial() {
  const m = new MeshLambertMaterial({ flatShading: true });
  m.userData.char = true;
  patch(m, null, false, false);
  return m;
}
function crowdMaterial(bones, far) {
  const m = new MeshLambertMaterial({ flatShading: true });
  patch(m, bones, far, false);
  return m;
}
function crowdDepthMaterial(bones) {
  const m = new MeshDepthMaterial({ depthPacking: RGBADepthPacking });
  patch(m, bones, true, true);
  return m;
}
const Q = new Quaternion(), S = new Vector3(), P = new Vector3(), C = new Vector3(), M = new Matrix4(), T = new Matrix4();
class Actor {
  /** `legs`: bones of layer 0; the rest is layer 1. Without it there is one layer. */
  constructor(asset, legs) {
    __publicField(this, "root", new Group());
    __publicField(this, "mat", actorMaterial());
    __publicField(this, "mx");
    __publicField(this, "layers", []);
    __publicField(this, "bones", /* @__PURE__ */ new Map());
    __publicField(this, "turned", /* @__PURE__ */ new Map());
    this.asset = asset;
    const sc = asset.scene;
    sc.rotation.y = Math.PI;
    this.root.add(sc);
    sc.traverse((o) => {
      this.bones.set(o.name, o);
      const m = o;
      if (!m.isSkinnedMesh) return;
      m.visible = m.name === "lod0";
      m.material = this.mat;
      m.castShadow = true;
      m.receiveShadow = false;
      m.frustumCulled = false;
    });
    this.mx = new AnimationMixer(sc);
    const pick = legs ? [(b) => legs.test(b), (b) => !legs.test(b)] : [() => true];
    pick.forEach((ok, k) => {
      const actions = /* @__PURE__ */ new Map();
      for (const [n, c] of asset.clips) {
        const sub = new AnimationClip(`${n}#${k}`, c.duration, c.tracks.filter((t) => ok(t.name.slice(0, t.name.lastIndexOf(".")))));
        actions.set(n, this.mx.clipAction(sub));
      }
      this.layers.push({ actions, cur: "", t: 0, fade: 0.12 });
    });
  }
  dur(clip) {
    return this.asset.clips.get(clip)?.duration ?? 1;
  }
  has(clip) {
    return this.asset.clips.has(clip);
  }
  bone(name) {
    return this.bones.get(name);
  }
  clip(layer = 0) {
    return this.layers[layer].cur;
  }
  time(layer = 0) {
    return this.layers[layer].t;
  }
  /** Shows `clip` at moment `t` (looped clips wrap). `layer` -1 = all. */
  set(clip, t, fade = 0.12, layer = -1) {
    this.layers.forEach((L, k) => {
      if (layer >= 0 && layer !== k) return;
      if (L.cur !== clip) {
        L.cur = clip;
        L.fade = fade;
      }
      L.t = t;
    });
  }
  /** After apply(): turns the named bones (and what hangs on them) by `yaw` around the vertical line through the first one,
   *  so the hero can shoot aside while his legs run on. */
  twist(names, yaw) {
    const pivot = this.bones.get(names[0]);
    if (!pivot || Math.abs(yaw) < 1e-3) return;
    pivot.updateWorldMatrix(true, false);
    C.setFromMatrixPosition(pivot.matrixWorld);
    T.makeRotationY(yaw);
    P.copy(C).applyMatrix4(T);
    T.setPosition(C.x - P.x, C.y - P.y, C.z - P.z);
    for (const n of names) {
      const b = this.bones.get(n);
      if (!b) continue;
      let k = this.turned.get(b);
      if (!k) this.turned.set(b, k = { q: new Quaternion(), p: new Vector3(), on: false });
      k.q.copy(b.quaternion);
      k.p.copy(b.position);
      k.on = true;
      b.updateWorldMatrix(true, false);
      M.copy(b.parent.matrixWorld).invert().multiply(T).multiply(b.matrixWorld).decompose(P, Q, S);
      b.position.copy(P);
      b.quaternion.copy(Q);
    }
  }
  apply(dt) {
    for (const [b, k] of this.turned) if (k.on) {
      b.quaternion.copy(k.q);
      b.position.copy(k.p);
      k.on = false;
    }
    for (const L of this.layers) {
      const step = L.fade > 0 ? dt / L.fade : 1;
      let any = false;
      for (const a of L.actions.values()) if (a.isScheduled() && a.weight > 0) any = true;
      for (const [n, a] of L.actions) {
        const on = n === L.cur;
        if (!on && !a.isScheduled()) continue;
        if (!a.isScheduled()) {
          a.reset();
          a.play();
          a.paused = true;
          a.weight = 0;
          a.enabled = true;
        }
        const w = !any && on ? 1 : Math.max(0, Math.min(1, a.weight + (on ? step : -step)));
        if (!on && w <= 0) {
          a.stop();
          continue;
        }
        a.weight = w;
        a.enabled = true;
        a.setEffectiveWeight(w);
        if (on) a.time = Math.max(0, Math.min(this.dur(n) - 1e-4, L.t));
      }
    }
    this.mx.update(0);
  }
}
function swingTime(t, at, hit, dur, from = 0, rate = 1) {
  return t < at ? from + (hit - from) * Math.max(0, t / at) : Math.min(dur, hit + (t - at) * rate);
}
function repeatTime(t, at, gap, n, hit, dur, wind = 0.45) {
  if (t < at) return swingTime(t, at, hit, dur);
  const k = Math.min(n - 1, Math.floor((t - at) / gap)), s = t - at - k * gap, back = Math.min(wind, gap * 0.6);
  if (k < n - 1 && s > gap - back) return hit * (0.35 + 0.65 * ((s - gap + back) / back));
  return Math.min(dur, hit + s);
}
const NEAR = 0.3, FAR = 1.2, THIN = 0.2;
const FIGHT = 1.5;
const eye = { on: false, x: 0, y: 0, z: 0, dx: 0, dy: 0, dz: 0, l2: 1, max: 0 };
function setSight(cx, cy, cz, hx, hy, hz) {
  eye.x = cx;
  eye.y = cy;
  eye.z = cz;
  eye.dx = hx - cx;
  eye.dy = hy - cy;
  eye.dz = hz - cz;
  eye.l2 = eye.dx * eye.dx + eye.dz * eye.dz;
  const l = Math.sqrt(eye.l2);
  eye.max = Math.max(0, 1 - FIGHT / Math.max(l, 1e-3));
  eye.on = l < 20;
}
function sightOf(x, y, z, r, h) {
  if (!eye.on) return 1;
  const ax = x - eye.x, az = z - eye.z, t = Math.max(0, Math.min(eye.max, eye.l2 > 1e-6 ? (ax * eye.dx + az * eye.dz) / eye.l2 : 0));
  const ex = ax - eye.dx * t, ez = az - eye.dz * t, d = Math.sqrt(ex * ex + ez * ez) - r;
  if (d >= FAR) return 1;
  const ly = eye.y + eye.dy * t;
  if (ly > y + h + 0.35 || ly < y - 0.5) return 1;
  const u = Math.max(0, Math.min(1, (d - NEAR) / (FAR - NEAR)));
  return THIN + (1 - THIN) * u * u * (3 - 2 * u);
}
const VEIL = {
  /** What is left of a covering part: 2 dots of 16. Layers use the same dots, so three of them hide no more than one. */
  thin: 0.13,
  /** The ground round the hero: free up to `mark`, whole bodies from `markEnd` on (m). */
  mark: 4.2,
  markEnd: 5.6,
  /** Room round the line to the hero, in his heights. */
  hero: 0.3,
  heroEnd: 0.6,
  /** Closer to the camera than this share of his height (within these metres) a body is only a wall; half as near it is thinnest. */
  near: 0.6,
  nearMin: 2.5,
  nearMax: 7
};
const ROOM = { from: 2, share: 0.5, max: 4, close: 3, far: 16 };
const f = (v) => v.toFixed(3);
const VEIL_GLSL = (
  /* glsl */
  `
float veilPart(float px, float py, float pz, float cx, float cy, float cz, float hx, float hy, float hz, float gy, float lift, float tall, float seen, float close) {
  if (tall <= 0.0) return 1.0;
  float dx = px - cx; float dy = py - cy; float dz = pz - cz;
  float part = smoothstep(close * 0.5, close, sqrt(dx * dx + dy * dy + dz * dz));
  float up = py - gy; float high = cy - gy;
  float loose = lift > 0.0 ? 1.0 - smoothstep(lift, lift + 0.4, up) : 0.0;
  if (high > max(up, 0.0) + 0.01) {
    float k = high / (high - max(up, 0.0)); float gx = cx + dx * k - hx; float gz = cz + dz * k - hz;
    part = min(part, max(smoothstep(${f(VEIL.mark)}, ${f(VEIL.markEnd)}, sqrt(gx * gx + gz * gz)), loose));
  }
  float len2 = max(dx * dx + dz * dz, 0.0001); float t = ((hx - cx) * dx + (hz - cz) * dz) / len2; float ahead = (t - 1.0) * sqrt(len2);
  float qx = cx + dx * t - hx; float qy = cy + dy * t - hy; float qz = cz + dz * t - hz;
  float over = max(max(0.0 - qy, qy - tall), 0.0);
  part = min(part, max(smoothstep(tall * ${f(VEIL.hero)}, tall * ${f(VEIL.heroEnd)}, sqrt(qx * qx + qz * qz + over * over)), max(loose, 1.0 - smoothstep(0.2, 0.8, ahead))));
  part = min(part, max(seen, 1.0 - smoothstep(0.5, 1.5, ahead)));
  return ${f(VEIL.thin)} + ${f(1 - VEIL.thin)} * part;
}
`
);
const hero = { value: new Vector4() }, size = { value: new Vector2() };
let stood = 0, room = 0, perched = false;
const wayOf = (m) => {
  var _a;
  return (_a = m.userData).way ?? (_a.way = { value: new Vector2(1, VEIL.nearMin) });
};
function veil(m) {
  if (m.userData.veiled) return;
  m.userData.veiled = true;
  const before = m.onBeforeCompile, key = m.userData.char ? "char-veil" : "veil", way = wayOf(m);
  m.onBeforeCompile = (s, r) => {
    before.call(m, s, r);
    s.uniforms.uVeilHero = hero;
    s.uniforms.uVeilSize = size;
    s.uniforms.uVeilWay = way;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vVeil;").replace("#include <project_vertex>", "#include <project_vertex>\nvec4 veilAt = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\nveilAt = instanceMatrix * veilAt;\n#endif\nvVeil = (modelMatrix * veilAt).xyz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vVeil;
uniform vec4 uVeilHero;
uniform vec2 uVeilSize;
uniform vec2 uVeilWay;
${DOTS.replace("charDots", "veilDots")}${VEIL_GLSL}`).replace("#include <color_fragment>", "#include <color_fragment>\nveilDots(veilPart(vVeil.x, vVeil.y, vVeil.z, cameraPosition.x, cameraPosition.y, cameraPosition.z, uVeilHero.x, uVeilHero.y, uVeilHero.z, uVeilHero.w, uVeilSize.y, uVeilSize.x, uVeilWay.x, uVeilWay.y));");
  };
  m.customProgramCacheKey = () => key;
  m.needsUpdate = true;
}
const TALL = { broodMother: 9, ...Object.fromEntries(Object.entries(BOSSES).flatMap(([id, b]) => b ? [[id, CHARS[b.char].h * b.scale]] : [])) };
function roomFor(h, dist) {
  const u = Math.max(0, Math.min(1, (dist - h * 0.25 - ROOM.close) / (ROOM.far - ROOM.close)));
  return Math.max(0, Math.min(ROOM.max, (h - ROOM.from) * ROOM.share)) * (1 - u * u * (3 - 2 * u));
}
function near(w, slot) {
  const E = w.enemies;
  if (slot < 0 || !E.isAlive(slot)) return;
  const h = TALL[E.types[E.type[slot]].id];
  if (h) {
    const dx = E.x[slot] - w.player.pos.x, dz = E.z[slot] - w.player.pos.z;
    room = Math.max(room, roomFor(h, Math.sqrt(dx * dx + dz * dz)));
  }
}
function veilFrame(w, c) {
  const p = w.player, k = p.sizeScale || 1, h = p.pos, S2 = w.bosses ? boss3(w) : null;
  setSight(c.x, c.y, c.z, h.x, h.y + 1.2 * k, h.z);
  stood = p.onGround ? h.y : Math.min(stood, h.y);
  if (p.onGround) perched = !!S2 && S2.mother.riding;
  hero.value.set(h.x, h.y, h.z, stood);
  size.value.set(Math.hypot(c.x - h.x, c.y - h.y, c.z - h.z) < 24 && !w.terrain.voidAll ? 2.1 * k : 0, perched ? 0.6 : 0);
  room = 0;
  if (!S2 || w.terrain.voidAll) return;
  const B = w.bosses;
  near(w, B.mini.slot);
  near(w, B.king.slot);
  near(w, S2.tax.slot);
  near(w, S2.hunter.slot);
  near(w, S2.mother.slot);
  const i = S2.mother.slot, E = w.enemies;
  if (i >= 0 && E.isAlive(i)) for (const m of SKINS.veiled) setWay(m, E.x[i], w.terrain.rawHeight(E.x[i], E.z[i]), E.z[i], 2.5, BACK_Y);
}
const veilRoom = () => room;
function setWay(m, x, y, z, r, h) {
  wayOf(m).value.set(Math.max(0, (sightOf(x, y, z, r, h) - 0.2) / 0.8), Math.max(VEIL.nearMin, Math.min(VEIL.nearMax, h * VEIL.near)));
}
const clamp01$1 = (u) => u < 0 ? 0 : u > 1 ? 1 : u;
const easeOut = (u) => 1 - (1 - u) * (1 - u);
class Skin {
  constructor(asset, look, scene) {
    __publicField(this, "a");
    __publicField(this, "def");
    __publicField(this, "gait", 0);
    __publicField(this, "fast", false);
    __publicField(this, "time", 0);
    this.look = look;
    this.a = new Actor(asset);
    this.def = CHARS[look.char];
    veil(this.a.mat);
    this.a.root.visible = false;
    scene.add(this.a.root);
  }
  /** Takes over from the old rig: copies the glow, hides it. Returns false when there is nothing to draw. */
  take(root, mat) {
    const on = root.visible;
    root.visible = false;
    this.a.root.visible = on;
    glow(this.a.mat, mat.emissive);
    const p = root.position, h = this.def.h * this.look.scale;
    setWay(this.a.mat, p.x, p.y, p.z, h * 0.18, h);
    return on;
  }
  walk(v, scale, dt, fade = 0.2, slow = 0) {
    const A = this.a, D = this.def;
    if (v < 0.3) {
      if (A.clip() !== "idle") this.gait = 0;
      this.gait = (this.gait + dt / A.dur("idle")) % 1;
      A.set("idle", this.gait * A.dur("idle"), fade);
      return;
    }
    const need = v / (D.walk.speed * scale);
    if (D.run) {
      if (need > 1.9) this.fast = true;
      else if (need < 1.5) this.fast = false;
    }
    const g = this.fast ? D.run : D.walk, d = A.dur(g.clip);
    this.gait = (this.gait + dt * Math.min(D.maxRate ?? 3.2, v / (g.speed * scale)) / d) % 1;
    A.set(g.clip, this.gait * d, fade + slow);
  }
  /** Back and forth around a moment of a clip: a pose that is held but not frozen. */
  sway(clip, at, amp, freq, fade = 0.15) {
    this.a.set(clip, at + Math.sin(this.time * freq) * amp, fade);
  }
}
class BellSkin extends Skin {
  update(w, root, mat, dt) {
    if (!this.take(root, mat)) return;
    this.time += dt;
    const A = this.a, M2 = w.bosses.mini, E = w.enemies, i = M2.slot, s = this.look.scale, alive = w.bosses.minibossActive && E.isAlive(i);
    A.root.scale.setScalar(s);
    if (!alive) {
      const sink = Math.max(0, M2.deadT - 2.5) / 0.5;
      A.root.position.set(M2.deadX, M2.deadY - sink * sink * 2, M2.deadZ);
      A.set("death", Math.min(A.dur("death"), M2.deadT * 1.1), 0.1);
      A.apply(dt);
      return;
    }
    if (M2.burrow.phase === BURROW_UNDER) A.root.visible = false;
    A.root.position.copy(root.position);
    A.root.rotation.set(0, M2.yaw, 0);
    const t = M2.atkT, rage = E.hp[i] / E.maxHp[i] < 0.5, k = rage ? 0.85 : 1, bell = A.dur("bell"), hit = A.dur("attack");
    switch (M2.atk) {
      case MB_RING:
        A.set("bell", repeatTime(t, 0.9 * k, rage ? RING_GAP_ENRAGED : RING_GAP, rage ? 3 : 2, 0.6, bell));
        break;
      case MB_TOCSIN:
        A.set("bell", repeatTime(t, 1.1 * k, rage ? TOCSIN_GAP_ENRAGED : TOCSIN_GAP, 3, 0.6, bell));
        break;
      case MB_SLAM:
        A.set("attack", swingTime(t, 1 * k, 0.6, hit));
        break;
      case MB_DROP: {
        const air = 0.35 * k, land = 1.35 * k;
        A.set("attack", t < air ? t / air * 0.2 : swingTime(t - air, land - air, 0.6, hit, 0.2));
        break;
      }
      case MB_ECHO: {
        const at = 0.8 * k;
        A.set("bell", t < at ? swingTime(t, at, 0.6, bell) : 0.62 + (t - at) % 0.24 * 1.4);
        break;
      }
      case MB_SUMMON:
        A.set("bell", swingTime(t, 0.8, 0.6, bell));
        break;
      case MB_DAZE:
        this.sway("hit", 0.2, 0.05, 7);
        A.root.rotation.z = Math.sin(this.time * 4) * 0.07;
        break;
      default:
        this.walk(Math.hypot(E.vx[i], E.vz[i]), s, dt);
    }
    A.apply(dt);
  }
}
class KingSkin extends Skin {
  constructor() {
    super(...arguments);
    __publicField(this, "twist", 0);
  }
  update(w, root, mat, dt, crown) {
    const K = w.bosses.king, own = this.a.bone("crown");
    const mine = root.visible && !K.crownDetached && K.crownFallT < 0;
    if (crown && (mine || !root.visible && !K.crownDetached && K.crownFallT < 0)) crown.visible = false;
    if (!this.take(root, mat)) return;
    this.time += dt;
    const A = this.a, E = w.enemies, i = K.slot, s = this.look.scale, alive = E.isAlive(i), t = K.atkT, tel = K.enraged ? 0.82 : 1;
    const at = A.dur("attack"), bt = A.dur("bite"), av = A.dur("avalanche");
    const dig = alive ? K.burrow.depth01 : 0;
    A.root.scale.setScalar(s);
    A.root.position.set(alive ? E.x[i] : K.deathX, (alive ? E.y[i] : K.deathY) + K.alt - dig * dig * 13, alive ? E.z[i] : K.deathZ);
    let twist = 0;
    const turn = (strike, amp) => {
      twist = t < strike ? amp * easeOut(clamp01$1(t / strike)) : amp * (1 - 2 * clamp01$1((t - strike) / 0.18)) * (1 - clamp01$1((t - strike - 0.3) / 0.3));
    };
    if (K.mode === "intro") {
      if (K.t < 2.2) A.set("attack", 0.55 + 0.2 * clamp01$1(K.t / 2.2), 0.1);
      else A.set("attack", swingTime(K.t - 2.2, 1e-3, 0.93, at));
    } else if (K.mode === "stagger") this.sway("hit", 0.22, 0.06, 6);
    else if (K.mode === "dying" || K.mode === "gone") A.set("death", K.mode === "gone" ? A.dur("death") : Math.min(A.dur("death"), K.t), 0.15);
    else switch (K.atk) {
      case "sweep":
        A.set("attack", swingTime(t, SWEEP_T * tel, 0.93, at));
        turn(SWEEP_T * tel, 0.5);
        break;
      // the stone fist, then the chest from the other side
      case "dual":
        if (t < DUAL_T1 + 0.1) {
          A.set("attack", swingTime(t, DUAL_T1, 0.93, at, 0.25));
        } else A.set("bite", swingTime(t - DUAL_T1 - 0.1, DUAL_T2 - DUAL_T1 - 0.1, 0.99, bt, 0.8), 0.08);
        break;
      case "slam":
        A.set("attack", repeatTime(t, 0.85, KING_WAVE_GAP, K.rampT > 0 ? 1 : (K.phase >= 3 ? 3 : K.phase >= 2 ? 2 : 1) + (K.enraged && K.phase >= 2 ? 1 : 0), 0.93, at, 0.5));
        break;
      case "split":
        A.set("attack", swingTime(t, SPLIT_T * tel, 0.93, at, 0.3));
        break;
      case "throw":
        if (t < THROW_T + 0.6) A.set("bite", swingTime(t, THROW_T, 0.8, bt));
        else this.walk(0, s, dt);
        break;
      case "lunge":
        A.set("bite", swingTime(t, LUNGE_T * tel, 0.93, bt));
        break;
      case "bash":
        A.set("bite", swingTime(t, BASH_T * tel, 0.99, bt, 0.2));
        turn(BASH_T * tel, -0.4);
        break;
      case "grab":
        A.set("avalanche", swingTime(t, GRAB_T * tel, 0.95, av));
        break;
      case "laser":
        A.set("avalanche", t < LASER_WARM ? t : 1.1 + Math.sin(this.time * 9) * 0.08);
        break;
      case "summon":
        A.set("avalanche", swingTime(t, 1, 0.95, av));
        break;
      case "leap":
        A.set("attack", t < 1.15 ? swingTime(t, 1.15, 0.9, at, 0.3) : swingTime(t - 1.15, 1e-3, 0.93, at));
        break;
      case "rain":
        A.set("avalanche", swingTime(t, 0.9, 0.95, av, 0, 0.6));
        break;
      // leans on the fist beside the blade that lies on the ground
      case "planted":
        this.sway("attack", 1.05, 0.02, 3);
        break;
      default:
        this.walk(alive ? Math.hypot(E.vx[i], E.vz[i]) : 0, s, dt);
    }
    this.twist += (twist - this.twist) * Math.min(1, dt * 20);
    A.root.rotation.set(0, K.yaw + this.twist, 0);
    A.apply(dt);
    if (own) own.scale.setScalar(mine ? 1 : 1e-3);
  }
}
const REELS = [[0, 0.15], [0.2 + STAMP_DELAY, 1.25], [0.2 + STAMP_DELAY + STAMP_EVERY, 1.58], [0.2 + STAMP_DELAY + 2 * STAMP_EVERY, 1.9], [0.2 + STAMP_DELAY + 3 * STAMP_EVERY, 2.2]];
class TaxSkin extends Skin {
  update(w, root, mat, dt) {
    if (!this.take(root, mat)) return;
    this.time += dt;
    const A = this.a, M2 = boss3(w).tax, E = w.enemies, i = M2.slot, alive = i >= 0 && E.isAlive(i) && M2.deadT < 0, t = M2.atkT;
    const puff = alive && M2.pulling > 0 ? 1 + 0.03 * Math.sin(this.time * 24) : 1, s = this.look.scale * M2.grow * puff;
    A.root.position.copy(root.position);
    A.root.rotation.set(0, M2.yaw, 0);
    A.root.scale.setScalar(s);
    if (!alive) {
      const sink = Math.max(0, M2.deadT - 2.2) / 0.4;
      A.root.position.y -= sink * sink * 2;
      A.set("death", Math.min(A.dur("death"), M2.deadT * 1.4), 0.1);
      A.apply(dt);
      return;
    }
    const at = A.dur("attack");
    if (M2.atk === TX_STAMP) {
      let k = 0;
      while (k < REELS.length - 2 && t > REELS[k + 1][0]) k++;
      const [a, b] = [REELS[k], REELS[k + 1]];
      A.set("spin", Math.min(A.dur("spin"), a[1] + (t - a[0]) / (b[0] - a[0]) * (b[1] - a[1])));
    } else if (M2.atk === TX_COINS) A.set("cards", t < FAN_WIND ? swingTime(t, FAN_WIND, 0.55, 9) : Math.min(A.dur("cards"), 0.55 + (t - FAN_WIND) * 0.65));
    else if (M2.atk === TX_SEIZE) {
      if (M2.chainT >= 0) this.sway("attack", 0.98, 0.03 + 0.03 * (M2.chainT / CHAIN_TIME), 14);
      else A.set("attack", swingTime(t, 0.7, 0.8, at));
    } else if (M2.atk === TX_LEAP) A.set("attack", t < LEAP_TIME ? swingTime(t, LEAP_TIME, 0.78, at, 0.2) : swingTime(t - LEAP_TIME, 1e-3, 0.8, at));
    else if (M2.atk === TX_STUMBLE) {
      this.sway("hit", 0.25, 0.1, 6);
      A.root.rotation.z = Math.sin(t * 8) * 0.12;
    } else this.walk(Math.hypot(E.vx[i], E.vz[i]), s, dt);
    A.apply(dt);
  }
}
class HunterSkin extends Skin {
  update(w, root, mat, dt) {
    if (!this.take(root, mat)) return;
    this.time += dt;
    const A = this.a, M2 = boss3(w).hunter, E = w.enemies, i = M2.slot, alive = i >= 0 && E.isAlive(i) && M2.deadT < 0, s = this.look.scale, t = M2.atkT, at = A.dur("attack");
    A.root.position.copy(root.position);
    A.root.rotation.set(0, M2.yaw, 0);
    A.root.scale.setScalar(s);
    if (!alive) {
      const sink = Math.max(0, M2.deadT - 2) / 0.4;
      A.root.position.y -= sink * sink * 1.5;
      A.set("death", Math.min(A.dur("death"), M2.deadT), 0.1);
      A.apply(dt);
      return;
    }
    const v = Math.hypot(E.vx[i], E.vz[i]);
    switch (M2.atk) {
      case HU_BOLT:
        A.set("attack", repeatTime(t, BOLT_WIND, 0.65, E.hp[i] / E.maxHp[i] < 0.5 ? 2 : 1, 0.5, at));
        break;
      case HU_BURST: {
        const k = (t - 0.75) / 0.15;
        A.set("attack", t < 0.75 ? swingTime(t, 0.75, 0.5, at) : k < BURST_N - 1 ? 0.42 + 0.1 * (k % 1) : 0.5 + (t - 0.75 - (BURST_N - 1) * 0.15));
        break;
      }
      case HU_TRAPS:
        A.set("bite", swingTime(t, 0.25, 0.46, A.dur("bite"), 0.15));
        break;
      case HU_MARK:
        A.set("attack", t < MARK_WIND ? swingTime(t, MARK_WIND, 0.36, at) : 0.36 + Math.sin(this.time * 40) * 0.015);
        break;
      case HU_LEAP:
        this.walk(9, s, dt, 0.12);
        break;
      // head on the ground, out of breath: the opening
      case HU_RELOAD:
        this.sway("bite", 0.58, 0.04, 5);
        break;
      default:
        this.walk(v, s, dt, 0.45);
    }
    A.apply(dt);
  }
}
const KINDS = { bellRinger: BellSkin, lastKing: KingSkin, taxCollector: TaxSkin, stalker: HunterSkin };
const BOSS_IDS = Object.keys(KINDS);
function bossSkin(id, asset, scene) {
  const look = BOSSES[id];
  return look ? new KINDS[id](asset, look, scene) : null;
}
const CAP = [40, 120, ENEMY_CAPACITY + 64];
const LOD_R = [11, 23];
const SHADOW_R = 36;
const CORPSES = 48, HIT_GAP = 0.9, FADE = 0.12, TRAILS = 40;
const DEATH_RATE = 1.35, DEATH_HOLD = 0.35, DEATH_SINK = 0.35;
const clamp01 = (u) => u < 0 ? 0 : u > 1 ? 1 : u;
class Level {
  constructor(geo, mat, cap) {
    __publicField(this, "mesh");
    __publicField(this, "anim");
    __publicField(this, "n", 0);
    const g = geo.clone();
    this.anim = new InstancedBufferAttribute(new Float32Array(cap * 4), 4).setUsage(DynamicDrawUsage);
    g.setAttribute("aAnim", this.anim);
    const m = this.mesh = new InstancedMesh(g, mat, cap);
    m.instanceMatrix.setUsage(DynamicDrawUsage);
    m.instanceColor = new InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3).setUsage(DynamicDrawUsage);
    m.count = 0;
    m.frustumCulled = false;
    m.castShadow = false;
    m.receiveShadow = false;
  }
  put(m, a, b, mix, r, g, bl, seen = 1) {
    const n = this.n++;
    m.toArray(this.mesh.instanceMatrix.array, n * 16);
    const A = this.anim.array, C2 = this.mesh.instanceColor.array, o = n * 3, q = n * 4;
    A[q] = a;
    A[q + 1] = b;
    A[q + 2] = mix;
    A[q + 3] = seen;
    C2[o] = r;
    C2[o + 1] = g;
    C2[o + 2] = bl;
  }
  flush(uploaded) {
    if (uploaded <= 0) return;
    for (const [at, k] of [[this.mesh.instanceMatrix, 16], [this.mesh.instanceColor, 3], [this.anim, 4]]) {
      at.clearUpdateRanges();
      at.addUpdateRange(0, uploaded * k);
      at.needsUpdate = true;
    }
  }
}
class Model {
  constructor(id, asset, clips, group) {
    __publicField(this, "baked");
    __publicField(this, "levels");
    __publicField(this, "shadow");
    __publicField(this, "def");
    this.id = id;
    this.def = CHARS[id];
    this.baked = bakeChar(asset, clips);
    const [near2, mid = near2, far = mid, rough = far] = asset.lods, plain = crowdMaterial(this.baked.tex, true);
    this.levels = [near2, mid, far].map((g, l) => new Level(g, l === 2 ? plain : crowdMaterial(this.baked.tex, false), CAP[l]));
    const S2 = this.shadow = new Level(rough, plain, CAP[2]), M2 = S2.mesh;
    for (const L of [...this.levels, S2]) {
      L.mesh.name = `char-${id}`;
      group.add(L.mesh);
    }
    M2.castShadow = true;
    M2.customDepthMaterial = crowdDepthMaterial(this.baked.tex);
    M2.onBeforeShadow = () => {
      M2.count = S2.n;
    };
    M2.onAfterShadow = () => {
      M2.count = 0;
    };
  }
  /** `l` 3 = outside the picture: only its shadow can be seen. */
  put(l, m, a, b, mix, r, g, bl, shadow, seen = 1) {
    if (l < 3) this.levels[l].put(m, a, b, mix, r, g, bl, seen);
    if (shadow && this.shadow.n < CAP[2]) this.shadow.put(m, a, b, mix, 1, 1, 1);
  }
  begin() {
    for (const L of this.levels) L.n = 0;
    this.shadow.n = 0;
  }
  end() {
    for (const L of this.levels) {
      L.mesh.count = L.n;
      L.mesh.visible = L.n > 0;
      L.flush(L.n);
    }
    this.shadow.mesh.count = 0;
    this.shadow.mesh.visible = this.shadow.n > 0;
    this.shadow.flush(this.shadow.n);
  }
}
function clipsOf(look) {
  const d = CHARS[look.char], out = ["idle", d.walk.clip, "hit", look.end?.clip ?? "death"];
  if (look.birth) out.push(look.birth);
  for (const k in look.beat) out.push(look.beat[k]);
  if (d.run) out.push(d.run.clip);
  if (look.contact) out.push(look.contact.clip);
  for (const t of [look.state, look.hold, look.loop]) for (const k in t) out.push(t[k].clip);
  return [...new Set(out)];
}
class Crowd {
  constructor() {
    __publicField(this, "group", new Group());
    /** Filled for the statistics of the test page. */
    __publicField(this, "stats", { near: 0, mid: 0, far: 0, hidden: 0, corpses: 0 });
    __publicField(this, "models", /* @__PURE__ */ new Map());
    /** Per enemy type index: its look and model once loaded. */
    __publicField(this, "looks", []);
    __publicField(this, "types", null);
    // per slot
    __publicField(this, "uid", new Float64Array(ENEMY_CAPACITY).fill(-1));
    __publicField(this, "clip", new Array(ENEMY_CAPACITY).fill(null));
    __publicField(this, "t", new Float32Array(ENEMY_CAPACITY));
    __publicField(this, "from", new Float32Array(ENEMY_CAPACITY));
    __publicField(this, "fade", new Float32Array(ENEMY_CAPACITY));
    /** 0 = moving, 1 = wind-up driven by the game, 2 = the swing runs out by itself, 3 = hit reaction. */
    __publicField(this, "mode", new Uint8Array(ENEMY_CAPACITY));
    __publicField(this, "hitCd", new Float32Array(ENEMY_CAPACITY));
    __publicField(this, "dig", new Float32Array(ENEMY_CAPACITY));
    __publicField(this, "fast", new Uint8Array(ENEMY_CAPACITY));
    __publicField(this, "lx", new Float32Array(ENEMY_CAPACITY));
    __publicField(this, "ly", new Float32Array(ENEMY_CAPACITY));
    __publicField(this, "lz", new Float32Array(ENEMY_CAPACITY));
    __publicField(this, "lyaw", new Float32Array(ENEMY_CAPACITY));
    __publicField(this, "ls", new Float32Array(ENEMY_CAPACITY));
    __publicField(this, "ltype", new Uint16Array(ENEMY_CAPACITY));
    __publicField(this, "lst", new Uint8Array(ENEMY_CAPACITY));
    __publicField(this, "lt", new Float32Array(ENEMY_CAPACITY));
    __publicField(this, "stamp", new Int32Array(ENEMY_CAPACITY).fill(-1));
    __publicField(this, "live", new Int32Array(ENEMY_CAPACITY));
    __publicField(this, "nLive", 0);
    __publicField(this, "prev", new Int32Array(ENEMY_CAPACITY));
    __publicField(this, "nPrev", 0);
    __publicField(this, "corpses", Array.from({ length: CORPSES }, () => ({ model: null, clip: "death", from: 0, rate: DEATH_RATE, x: 0, y: 0, z: 0, yaw: 0, s: 1, t: 0, dur: 1 })));
    /** Visible part of the enemy being drawn. */
    __publicField(this, "seen", 1);
    __publicField(this, "frame", 0);
    __publicField(this, "simT", 0);
    __publicField(this, "dt", 0);
    __publicField(this, "version", -1);
    __publicField(this, "r", [LOD_R[0], LOD_R[1]]);
    __publicField(this, "m", new Matrix4());
    __publicField(this, "q", new Quaternion());
    __publicField(this, "p", new Vector3());
    __publicField(this, "s", new Vector3());
    __publicField(this, "up", new Vector3(0, 1, 0));
    __publicField(this, "trail");
    __publicField(this, "nTrail", 0);
    /** Set by the renderer: 0..1 between two ticks. */
    __publicField(this, "alpha", 1);
    /** Enemies outside its view are not drawn. The matrices are one frame old, so the test has a margin. */
    __publicField(this, "camera", null);
    __publicField(this, "frustum", new Frustum());
    __publicField(this, "pv", new Matrix4());
    __publicField(this, "ball", new Sphere());
    this.group.name = "crowd";
    const g = new RingGeometry(0.62, 1, 14, 1, 0, 2.2), n = g.attributes.position.count, c = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = Math.atan2(g.attributes.position.getY(i), g.attributes.position.getX(i)) / 2.2;
      c.fill(a * a, i * 3, i * 3 + 3);
    }
    g.setAttribute("color", new BufferAttribute(c, 3));
    g.rotateX(-Math.PI / 2);
    this.trail = new InstancedMesh(g, new MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.75, blending: AdditiveBlending, depthWrite: false, side: DoubleSide }), TRAILS);
    this.trail.instanceColor = new InstancedBufferAttribute(new Float32Array(TRAILS * 3).fill(1), 3);
    this.trail.frustumCulled = false;
    this.trail.count = 0;
    this.trail.renderOrder = 4;
    this.group.add(this.trail);
  }
  /** Bakes a loaded character; from the next frame on its enemies wear it. */
  add(asset) {
    if (this.models.has(asset.id)) return;
    const clips = Object.values(MOBS).filter((l) => l?.char === asset.id).flatMap(clipsOf);
    if (clips.length) {
      this.models.set(asset.id, new Model(asset.id, asset, clips, this.group));
      this.types = null;
    }
  }
  begin(w) {
    const E = w.enemies;
    if (this.types !== E.types) {
      this.types = E.types;
      this.looks = E.types.map((t) => {
        const look = MOBS[t.id], model = look && this.models.get(look.char);
        return look && model ? { look, model, scale: look.height / model.def.h } : null;
      });
    }
    const now = (w.tickCount - 1 + this.alpha) * SIM_DT;
    this.dt = Math.max(0, Math.min(0.1, now - this.simT));
    this.simT = now;
    if (this.version !== w.terrainVersion || now < 0.05) {
      this.version = w.terrainVersion;
      for (const c of this.corpses) c.model = null;
      this.nLive = 0;
    }
    this.frame++;
    this.prev.set(this.live.subarray(0, this.nLive));
    this.nPrev = this.nLive;
    this.nLive = 0;
    this.nTrail = 0;
    for (const M2 of this.models.values()) M2.begin();
    this.stats.near = this.stats.mid = this.stats.far = this.stats.hidden = this.stats.corpses = 0;
    if (this.camera) this.frustum.setFromProjectionMatrix(this.pv.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse));
  }
  play(i, c, t, fade = FADE) {
    const old = this.clip[i];
    if (old && old !== c) {
      this.from[i] = old.row + Math.round(clamp01(this.t[i] / old.dur) * (old.n - 1));
      this.fade[i] = fade;
    }
    this.clip[i] = c;
    this.t[i] = t;
  }
  put(w, i, x, y, z, emerge, kr, kg, kb, inflate) {
    const L = this.looks[w.enemies.type[i]];
    if (!L) return false;
    const E = w.enemies, { look, model, scale } = L, C2 = model.baked.clips, D = model.def, dt = this.dt;
    if (this.uid[i] !== E.uid[i]) {
      if (this.stamp[i] === this.frame - 1 && this.uid[i] >= 0) this.bury(i);
      this.uid[i] = E.uid[i];
      this.clip[i] = null;
      this.mode[i] = 0;
      this.fade[i] = 0;
      this.hitCd[i] = 0;
      this.dig[i] = look.dig?.[E.st[i]] ?? 0;
      this.fast[i] = 0;
    }
    this.stamp[i] = this.frame;
    this.live[this.nLive++] = i;
    const st = E.st[i], sT = E.stT[i], s = scale * (E.scale[i] || 1), yaw = E.yaw[i];
    const vx = E.vx[i], vz = E.vz[i], v = Math.sqrt(vx * vx + vz * vz);
    if (this.fade[i] > 0) this.fade[i] -= dt;
    if (this.hitCd[i] > 0) this.hitCd[i] -= dt;
    const sw = look.state?.[st], hold = look.hold?.[st], loop = look.loop?.[st], beat = look.beat?.[st];
    let done = true;
    if (look.birth && E.spawnT[i] < C2.get(look.birth).dur) {
      const c2 = C2.get(look.birth);
      if (this.clip[i] !== c2) this.play(i, c2, 0, 0);
      this.t[i] = E.spawnT[i];
      this.mode[i] = 0;
    } else if (sw) {
      const a2 = sw.from ?? 0, c2 = C2.get(sw.clip), u = clamp01(sT / sw.time), t = a2 + (sw.hit - a2) * u;
      if (this.clip[i] !== c2 || this.mode[i] !== 1) {
        this.play(i, c2, t, sw.cut ? 0 : 0.08);
        this.mode[i] = 1;
      }
      this.t[i] = t;
      if (sT > sw.time) this.t[i] = sw.hit + Math.sin(this.simT * 50) * 0.02;
    } else if (hold) {
      const c2 = C2.get(hold.clip);
      if (this.clip[i] !== c2) this.play(i, c2, hold.at);
      else if (this.t[i] < hold.at) this.t[i] = Math.min(hold.at, this.t[i] + dt);
      else this.t[i] = hold.at + Math.sin(this.simT * 5 + i) * (hold.sway ?? 0);
      this.mode[i] = 2;
    } else if (loop) {
      const c2 = C2.get(loop.clip);
      if (this.clip[i] !== c2) this.play(i, c2, 0, loop.cut ? 0 : 0.08);
      this.t[i] = (this.t[i] + dt * (loop.speed > 0 ? Math.min(D.maxRate ?? 3.4, v / (loop.speed * s)) : 1)) % c2.dur;
      this.mode[i] = 0;
    } else if (beat) {
      const c2 = C2.get(beat);
      if (this.clip[i] !== c2) this.play(i, c2, 0, 0.12);
      this.t[i] = (this.t[i] + dt) % c2.dur;
      this.mode[i] = 0;
    } else done = false;
    if (!done && look.contact) {
      const k = look.contact, c2 = C2.get(k.clip), dx2 = w.player.pos.x - x, dz2 = w.player.pos.z - z, gap = Math.sqrt(dx2 * dx2 + dz2 * dz2) - (E.radius[i] + PLAYER_RADIUS * (w.player.sizeScale || 1) + 0.35);
      const cd = E.attackCd[i], u = Math.min(1 - cd / k.wind, 1 - gap / 1.4);
      if (cd <= k.wind && u > 0 && gap < 1.4) {
        const goal = k.hit * Math.min(1, u);
        if (this.mode[i] !== 1 || this.clip[i] !== c2) {
          this.play(i, c2, Math.max(0, goal - 0.12));
          this.mode[i] = 1;
        }
        this.t[i] += Math.max(-dt * 0.5, Math.min(dt * 4, goal - this.t[i]));
        done = true;
      } else if (this.mode[i] === 1 && cd < 0.75) this.mode[i] = 0;
    }
    if (!done) {
      const c2 = this.clip[i];
      if (this.mode[i] === 1) this.mode[i] = 2;
      if (this.mode[i] >= 2 && c2) {
        this.t[i] += dt * (this.mode[i] === 3 ? 1.5 : 1.35);
        if (this.t[i] >= c2.dur * (v > 1.2 ? 0.8 : 1)) this.mode[i] = 0;
        else done = true;
      }
      if (this.mode[i] === 0 && E.flash[i] > 0.1 && this.hitCd[i] <= 0) {
        this.hitCd[i] = HIT_GAP;
        this.play(i, C2.get("hit"), 0.04, 0.05);
        this.mode[i] = 3;
        done = true;
      }
    }
    if (!done) this.walk(i, C2, D, s, v, -(vx * Math.sin(yaw) + vz * Math.cos(yaw)), dt);
    let dx = 0, dz = 0;
    if (look.dig) {
      const goal = look.dig[st] ?? 0;
      this.dig[i] += (goal - this.dig[i]) * Math.min(1, dt * (goal > this.dig[i] ? 6 : 11));
      y -= this.dig[i] * look.height * (E.scale[i] || 1);
    }
    if (look.lunge && st === look.lunge.st) {
      const k = Math.sin(clamp01(sT / look.lunge.time) * Math.PI) * look.lunge.m * (E.scale[i] || 1);
      dx = -Math.sin(yaw) * k;
      dz = -Math.cos(yaw) * k;
    }
    if (look.burst && st === look.burst.st) {
      const u = clamp01(sT / look.burst.at);
      inflate *= 1 + (look.burst.grow - 1) * (u < 0.8 ? u * 0.4 : 0.32 + (u - 0.8) * 3.4);
    }
    if (!look.birth) y -= (1 - emerge) * look.height * 1.1;
    this.lx[i] = x;
    this.ly[i] = y;
    this.lz[i] = z;
    this.lyaw[i] = yaw;
    this.ls[i] = s;
    this.ltype[i] = E.type[i];
    this.lst[i] = st;
    this.lt[i] = sT;
    const c = this.clip[i], px = x - w.player.pos.x, pz = z - w.player.pos.z, d2 = px * px + pz * pz;
    this.p.set(x + dx, y, z + dz);
    this.q.setFromAxisAngle(this.up, yaw);
    this.s.setScalar(s * inflate);
    this.m.compose(this.p, this.q, this.s);
    const f2 = clamp01(this.t[i] / c.dur) * (c.n - 1), a = Math.floor(f2);
    this.seen = d2 < 150 ? sightOf(x + dx, y, z + dz, E.radius[i], s * D.h) : 1;
    if (this.fade[i] > 0) this.draw(model, d2, this.from[i], c.row + Math.round(f2), 1 - this.fade[i] / FADE, kr, kg, kb);
    else this.draw(model, d2, c.row + a, c.row + Math.min(c.n - 1, a + 1), f2 - a, kr, kg, kb);
    const tr = look.trail;
    if (tr && this.mode[i] >= 1 && this.mode[i] <= 2 && this.t[i] > tr.from && this.t[i] < tr.to && d2 < 900 && this.nTrail < TRAILS && c === C2.get(look.contact.clip)) {
      const u = (this.t[i] - tr.from) / (tr.to - tr.from), k = Math.sin(u * Math.PI);
      this.p.y += tr.y * s;
      this.q.setFromAxisAngle(this.up, yaw + 2.2 - u * Math.PI * 2.6);
      this.s.set(tr.r * s, 1, tr.r * s);
      this.trail.setMatrixAt(this.nTrail, this.m.compose(this.p, this.q, this.s));
      const h = tr.color;
      this.trail.instanceColor.setXYZ(this.nTrail++, (h >> 16 & 255) / 255 * k, (h >> 8 & 255) / 255 * k, (h & 255) / 255 * k);
    }
    return true;
  }
  /** Idle, walk or run with feet that match the ground speed. */
  walk(i, C2, D, s, v, ahead, dt) {
    if (v < 0.35) {
      const c2 = C2.get("idle");
      if (this.clip[i] !== c2) this.play(i, c2, i * 0.37 % c2.dur, 0.2);
      this.t[i] = (this.t[i] + dt) % c2.dur;
      return;
    }
    const need = v / (D.walk.speed * s);
    if (D.run) {
      if (need > 1.9) this.fast[i] = 1;
      else if (need < 1.5) this.fast[i] = 0;
    }
    const g = this.fast[i] ? D.run : D.walk, c = C2.get(g.clip);
    if (this.clip[i] !== c) {
      const old = this.clip[i], moving = old === C2.get(D.walk.clip) || D.run && old === C2.get(D.run.clip);
      this.play(i, c, moving ? this.t[i] / old.dur * c.dur : i * 0.618 % 1 * c.dur);
    }
    const rate = Math.min(D.maxRate ?? 3.4, v / (g.speed * s)) * (ahead < -0.4 * v ? -1 : 1);
    this.t[i] = ((this.t[i] + dt * rate) % c.dur + c.dur) % c.dur;
  }
  draw(M2, d2, a, b, mix, r, g, bl, lod = 0) {
    const size2 = this.s.y * M2.def.h;
    this.ball.center.copy(this.p);
    this.ball.center.y += size2 * 0.5;
    this.ball.radius = size2 * 1.1 + 2;
    let l = this.camera && !this.frustum.intersectsSphere(this.ball) ? 3 : d2 < this.r[0] * this.r[0] ? 0 : d2 < this.r[1] * this.r[1] ? 1 : 2;
    if (l < lod) l = lod;
    while (l < 2 && M2.levels[l].n >= CAP[l]) l++;
    if (l === 2 && M2.levels[2].n >= CAP[2]) return;
    M2.put(l, this.m, a, b, mix, r, g, bl, d2 < SHADOW_R * SHADOW_R, this.seen);
    if (l === 0) this.stats.near++;
    else if (l === 1) this.stats.mid++;
    else if (l === 2) this.stats.far++;
    else this.stats.hidden++;
  }
  /** `burst`: it blew itself up instead of being killed. */
  bury(i, burst = this.lst[i] === this.looks[this.ltype[i]]?.look.burst?.st && this.lt[i] > this.looks[this.ltype[i]].look.burst.at - 0.1) {
    const L = this.looks[this.ltype[i]];
    if (!L || this.dig[i] > 0.5) return;
    const B = burst ? L.look.burst : void 0;
    let c = this.corpses[0];
    for (const q of this.corpses) {
      if (!q.model) {
        c = q;
        break;
      }
      if (q.t > c.t) c = q;
    }
    c.clip = B ? B.clip : L.look.end?.clip ?? "death";
    c.from = B ? B.at : L.look.deathFrom?.[this.lst[i]] ?? 0;
    c.rate = B ? 1 : L.look.end?.rate ?? DEATH_RATE;
    const d = L.model.baked.clips.get(c.clip);
    c.model = L.model;
    c.x = this.lx[i];
    c.y = this.ly[i];
    c.z = this.lz[i];
    c.yaw = this.lyaw[i];
    c.s = this.ls[i] * (B ? B.grow : 1);
    c.t = 0;
    c.dur = d.dur - c.from;
  }
  end(w) {
    this.seen = 1;
    const E = w.enemies, near2 = (x, z) => {
      const dx = x - w.player.pos.x, dz = z - w.player.pos.z;
      return dx * dx + dz * dz;
    };
    for (let k = 0; k < this.nPrev; k++) {
      const i = this.prev[k];
      if (this.stamp[i] !== this.frame && (E.hp[i] <= 0 || this.lst[i] === this.looks[this.ltype[i]]?.look.burst?.st) && near2(this.lx[i], this.lz[i]) < 1300) this.bury(i, E.hp[i] > 0);
    }
    for (const c of this.corpses) {
      if (!c.model) continue;
      c.t += this.dt;
      const run = c.dur / c.rate, over2 = c.t - run - DEATH_HOLD;
      if (over2 > DEATH_SINK) {
        c.model = null;
        continue;
      }
      const d = c.model.baked.clips.get(c.clip), f2 = Math.min(1, (c.from + Math.min(c.t, run) * c.rate) / d.dur) * (d.n - 1), a = Math.floor(f2), sink = Math.max(0, over2 / DEATH_SINK);
      this.p.set(c.x, c.y - sink * sink * 0.8, c.z);
      this.q.setFromAxisAngle(this.up, c.yaw);
      this.s.setScalar(c.s * (1 - 0.35 * sink));
      this.m.compose(this.p, this.q, this.s);
      this.draw(c.model, near2(c.x, c.z), d.row + a, d.row + Math.min(d.n - 1, a + 1), f2 - a, 0.85, 0.85, 0.85, 1);
      this.stats.corpses++;
    }
    for (const M2 of this.models.values()) M2.end();
    this.trail.count = this.nTrail;
    this.trail.visible = this.nTrail > 0;
    if (this.nTrail) {
      this.trail.instanceMatrix.needsUpdate = true;
      this.trail.instanceColor.needsUpdate = true;
    }
    const over = (n, cap, k) => {
      this.r[k] = n > cap ? Math.max(LOD_R[k] * 0.4, this.r[k] * 0.98) : Math.min(LOD_R[k], this.r[k] * 1.01);
    };
    over(this.stats.near, 36, 0);
    over(this.stats.mid, 110, 1);
  }
}
const LEAD = 0.1, SWING_RATE = 1.7, MAX_RATE = 2.9;
const GAIT_UP = 1.5, GAIT_DOWN = 1.3;
const TWIST = 1.25;
const yawTo = (dx, dz) => Math.atan2(-dx, -dz);
class HeroActor {
  constructor(asset, look, heroId) {
    __publicField(this, "a");
    __publicField(this, "fix", new Group());
    __publicField(this, "size");
    __publicField(this, "gaits");
    __publicField(this, "old", /* @__PURE__ */ new Map());
    __publicField(this, "runT", 0);
    __publicField(this, "idleT", 0);
    __publicField(this, "gait", 0);
    __publicField(this, "swing", null);
    __publicField(this, "swings", 0);
    __publicField(this, "lastHp", 0);
    __publicField(this, "hitCd", 0);
    __publicField(this, "spec", 0);
    __publicField(this, "wasSlam", false);
    __publicField(this, "slamT", 0);
    __publicField(this, "deadT", 0);
    __publicField(this, "simT", 0);
    __publicField(this, "dashT", 0);
    __publicField(this, "dashing", false);
    /** Kunai in the air (its list of enemies hit), and where the hero was in the last frame. */
    __publicField(this, "kunai", null);
    __publicField(this, "lx", 0);
    __publicField(this, "lz", 0);
    __publicField(this, "yaw", 0);
    __publicField(this, "turn", 0);
    __publicField(this, "backwards", false);
    /** Direction held during a full-body clip and how much of it is taken. */
    __publicField(this, "holdYaw", 0);
    __publicField(this, "hold", 0);
    this.look = look;
    this.heroId = heroId;
    this.a = new Actor(asset, look.legs);
    const D = CHARS[look.char];
    this.size = look.height / D.h;
    this.gaits = [D.walk, D.run, D.bound].filter((g) => !!g);
    this.a.root.scale.setScalar(this.size);
    this.fix.add(this.a.root);
  }
  /** The next hero has no model: gives the old body back. */
  release() {
    this.fix.removeFromParent();
    for (const [c, v] of this.old) c.visible = v;
    this.old.clear();
  }
  start(s, speed = 1) {
    this.swing = { clip: s.clip, t: Math.max(0, s.hit - (s.lead ?? LEAD)), end: this.a.dur(s.clip) * 0.92, rate: (s.rate ?? SWING_RATE) * speed, full: !!s.full, cut: s === this.look.blink };
  }
  update(w, root, body, mat, slide, air, frame) {
    const p = w.player, A = this.a, L = this.look;
    if (w.relics.hero.id !== this.heroId) return;
    if (this.fix.parent !== body) {
      for (const c of body.children) this.old.set(c, c.visible);
      body.add(this.fix);
      this.yaw = root.rotation.y;
    }
    for (const c of body.children) c.visible = c === this.fix;
    glow(A.mat, mat.emissive);
    const dt = p.alive ? Math.min(frame, Math.max(0, w.time - this.simT) || frame) : frame;
    this.simT = w.time;
    if (!p.alive) {
      if (this.deadT === 0) {
        this.swing = null;
        body.rotation.set(0, 0, 0);
      }
      this.deadT += dt;
      root.visible = true;
      body.rotation.set(0, 0, 0);
      body.position.y = 0;
      body.scale.set(1, 1, 1);
      this.fix.position.y = 0;
      this.fix.rotation.x = 0;
      A.set("death", Math.min(this.deadT, A.dur("death")), 0.08);
      A.apply(frame);
      return;
    }
    if (this.deadT > 0) {
      this.deadT = 0;
      this.lastHp = p.hp;
    }
    if (p.swingCount < this.swings) this.swings = p.swingCount;
    const wi = w.weapons[0], spinning = p.spinT > 0 && L.spinAt !== void 0;
    if (p.swingCount !== this.swings) {
      this.swings = p.swingCount;
      if (!spinning && !(this.swing?.full && this.swing.t < this.swing.end * 0.8)) this.start(L.attack, Math.max(1, Math.min(2.2, p.stats.attackSpeed)));
    } else if (L.draw && wi && (!this.swing || this.swing.draw)) this.swing = this.drawAhead(w, L.draw);
    const cd = wi ? wi.specialCd : 0;
    if (L.special && cd > this.spec + 0.5) {
      this.start(L.special);
      if (L.special.full) {
        this.holdYaw = yawTo(p.swingDirX, p.swingDirZ);
        this.hold = 1;
      }
    }
    this.spec = cd;
    if (L.blink) this.watchKunai(w, L.blink, dt);
    this.lx = p.pos.x;
    this.lz = p.pos.z;
    if (p.slamming && L.slam) {
      this.slamT = Math.min(L.slam.hit - 0.12, (this.wasSlam ? this.slamT : L.slam.hit * 0.45) + dt);
      this.swing = { clip: L.slam.clip, t: this.slamT, end: A.dur(L.slam.clip) * 0.9, rate: 0, full: false, cut: false };
    } else if (this.wasSlam && this.swing) {
      this.swing.t = L.slam.hit;
      this.swing.rate = 1.5;
    }
    this.wasSlam = p.slamming && !!L.slam;
    this.hitCd -= dt;
    if (p.hp < this.lastHp - p.stats.maxHp * 0.03 && this.hitCd <= 0 && (!this.swing || this.swing.draw)) {
      this.hitCd = 0.6;
      this.swing = { clip: "hit", t: 0.03, end: A.dur("hit") * 0.9, rate: 1.3, full: false, cut: false };
    }
    this.lastHp = p.hp;
    const sp = p.speedH, s = this.size * (p.sizeScale || 1), held = this.swing?.full ?? false;
    this.hold = held ? 1 : Math.max(0, this.hold - dt * 6);
    let back = false;
    if (L.twist) back = this.face(w, root, body, dt, sp);
    if (this.hold > 0) root.rotation.y += angleDiff(root.rotation.y, this.holdYaw) * this.hold;
    this.idleT = (this.idleT + dt) % A.dur("idle");
    let legs = "idle", legT = this.idleT;
    if (!p.onGround || slide > 0.4) {
      legs = this.gaits[1].clip;
      legT = A.dur(legs) * (slide > 0.4 ? 0.12 : 0.62 + 0.04 * Math.sin(this.idleT * 9));
    } else if (sp > 0.8) {
      const G = this.gaits, rate = (k) => sp / (G[k].speed * s);
      while (this.gait < G.length - 1 && rate(this.gait) > GAIT_UP) this.gait++;
      while (this.gait > 0 && rate(this.gait - 1) < GAIT_DOWN) this.gait--;
      const g = G[this.gait], dur = A.dur(g.clip);
      this.runT = (this.runT + (back ? -1 : 1) * dt * Math.min(MAX_RATE, rate(this.gait)) / dur + 1) % 1;
      legs = g.clip;
      legT = this.runT * dur;
    }
    const moving = legs !== "idle";
    A.set(legs, legT, 0.1, 0);
    A.set(legs, legT, 0.12, 1);
    if (L.dash && this.playDash(p.dashTime, dt)) body.rotation.y = 0;
    else if (spinning) {
      A.set(L.attack.clip, L.spinAt, 0.06);
    } else if (this.swing) {
      const q = this.swing;
      q.t += dt * q.rate;
      if (q.t >= q.end) this.swing = null;
      else {
        const fade = q.cut ? 0 : q.clip === "hit" ? 0.05 : 0.04;
        A.set(q.clip, q.t, fade, 1);
        if (q.full || !moving || q.clip === L.slam?.clip && (p.slamming || p.landImpact > 0.2)) A.set(q.clip, q.t, q.full ? fade : 0.06, 0);
      }
    }
    this.fix.position.y = slide * 0.38;
    this.fix.rotation.x = -slide * 0.25;
    A.apply(frame);
    if (L.twist && this.hold < 0.5 && this.dashT <= 0) A.twist(L.twist, this.turn);
  }
  /** The next shot is due soon and he has just been shooting: the string is drawn, so the arrow leaves a drawn bow. */
  drawAhead(w, draw) {
    const wi = w.weapons[0], p = w.player, at = this.look.attack, speed = p.stats.attackSpeed * (w.input.attackHeld ? 1.5 : 1) * (w.fx.atkMul || 1);
    const eta = wi.cooldownLeft / Math.max(0.01, speed), period = wi.def.cooldown / Math.max(0.01, speed);
    if (eta > draw || p.swingT > period + 0.25) return null;
    return { clip: at.clip, t: Math.max(0, at.hit - (at.lead ?? LEAD) - Math.max(0, eta)), end: 9, rate: 0, full: false, cut: false, draw: true };
  }
  /** The kunai has landed and the hero is suddenly there. */
  watchKunai(w, blink, dt) {
    const p = w.player, flying = w.relics.shots.list.find((q) => q.kind === "kunai" && !q.r) ?? null;
    if (this.kunai && !flying) {
      const step = Math.hypot(p.pos.x - this.lx, p.pos.z - this.lz);
      if (step > 0.6 + p.speedH * Math.max(dt, 1 / 60) * 1.5) {
        this.start(blink);
        const k = this.kunai.hit.length > 0 ? -1 : 1;
        this.holdYaw = yawTo(p.swingDirX * k, p.swingDirZ * k);
        this.hold = 1;
      }
    }
    this.kunai = flying;
  }
  /** True while the dash clip is shown. */
  playDash(left, dt) {
    const D = this.look.dash, A = this.a;
    if (left > 0) {
      if (!this.dashing) {
        this.dashing = true;
        this.dashT = D.from;
        this.swing = null;
      }
      this.dashT = Math.min(D.to, Math.max(this.dashT + dt * 0.4, D.to - left));
    } else if (this.dashing || this.dashT > 0) {
      this.dashing = false;
      this.dashT += dt * 1.6;
      if (this.dashT >= A.dur(D.clip) * 0.86 || this.swing) this.dashT = 0;
    }
    if (this.dashT <= 0) return false;
    A.set(D.clip, this.dashT, 0.035);
    return true;
  }
  /** Shooters: the legs follow the run, the chest turns to the target; more than a quarter turn aside he runs backwards. */
  face(w, root, body, dt, sp) {
    const p = w.player, wi = w.weapons[0], aiming = p.swingT < 0.2 + (wi ? wi.def.cooldown / Math.max(0.5, p.stats.attackSpeed) : 0.3), aim = yawTo(p.swingDirX, p.swingDirZ);
    let goal = this.yaw, twist = 0;
    if (p.dashTime > 0) {
      goal = yawTo(p.dashDirX, p.dashDirZ);
      this.backwards = false;
    } else if (sp > 0.8) {
      goal = yawTo(p.vel.x, p.vel.z);
      if (aiming) {
        const off = Math.abs(angleDiff(goal, aim));
        if (off > 2) this.backwards = true;
        else if (off < 1.5) this.backwards = false;
        if (this.backwards) goal += Math.PI;
        const d = angleDiff(goal, aim);
        twist = Math.max(-TWIST, Math.min(TWIST, d));
        goal += d - twist;
      } else this.backwards = false;
    } else {
      this.backwards = false;
      if (aiming) goal = aim;
    }
    this.yaw += angleDiff(this.yaw, goal) * Math.min(1, dt * 16);
    this.turn += (twist - this.turn) * Math.min(1, dt * 22);
    root.rotation.y = this.yaw;
    if (this.backwards) body.rotation.x *= -0.6;
    return this.backwards;
  }
}
class CharacterModels {
  constructor(scene, camera) {
    __publicField(this, "crowd", new Crowd());
    __publicField(this, "state", /* @__PURE__ */ new Map());
    __publicField(this, "queue", []);
    __publicField(this, "floor", 0);
    __publicField(this, "hero", "");
    __publicField(this, "assets", /* @__PURE__ */ new Map());
    this.scene = scene;
    this.camera = camera;
    this.crowd.camera = camera;
    SKINS.crowd = this.crowd;
    scene.add(this.crowd.group);
    SKINS.veiled.forEach(veil);
  }
  /** Metres the camera steps back from a boss close by. */
  get room() {
    return veilRoom();
  }
  /** Every frame before the views. */
  frame(w, alpha) {
    this.crowd.alpha = alpha;
    veilFrame(w, this.camera.position);
    const hero2 = w.relics.hero.id;
    if (hero2 !== this.hero) {
      this.hero = hero2;
      SKINS.hero?.release();
      SKINS.hero = null;
      const L = HEROES[hero2];
      if (L) this.want(L.char, true);
      this.wear();
    }
    if (w.floor !== this.floor) {
      this.floor = w.floor;
      for (const c of charsFor(w.terrain.biome)) this.want(c);
    }
    if (w.bosses?.kingActive) for (const c of charsFor(biomeForFloor(w.floor + 1))) this.want(c);
    this.pump();
  }
  want(c, first = false) {
    if (this.state.has(c)) return;
    this.state.set(c, "wait");
    if (first) this.queue.unshift(c);
    else this.queue.push(c);
  }
  /** One file at a time: baking takes a few milliseconds and must not pile up in one frame. */
  pump() {
    if ([...this.state.values()].includes("busy")) return;
    const c = this.queue.shift();
    if (!c) return;
    this.state.set(c, "busy");
    loadChar(c).then((a) => {
      this.ready(a);
      this.state.set(c, "ready");
    }).catch((e) => {
      this.state.set(c, "failed");
      console.warn(`[descent] character ${c} not loaded, the old model stays`, e);
    });
  }
  ready(a) {
    this.assets.set(a.id, a);
    if (Object.values(MOBS).some((m) => m?.char === a.id)) this.crowd.add(a);
    for (const b of BOSS_IDS) if (BOSSES[b]?.char === a.id && !SKINS.bosses[b]) SKINS.bosses[b] = bossSkin(b, a, this.scene) ?? void 0;
    this.wear();
  }
  wear() {
    const L = HEROES[this.hero], a = L && this.assets.get(L.char);
    if (L && a && !SKINS.hero) SKINS.hero = new HeroActor(a, L, this.hero);
  }
  /** Test page and tests: true when nothing is being fetched any more. */
  get settled() {
    return !this.queue.length && ![...this.state.values()].some((s) => s === "busy" || s === "wait");
  }
  get loaded() {
    return [...this.state].filter(([, s]) => s === "ready").map(([c]) => c);
  }
}
export {
  CharacterModels
};
