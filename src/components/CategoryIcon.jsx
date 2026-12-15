import AcUnitIcon from "@mui/icons-material/AcUnit";
import ApartmentIcon from "@mui/icons-material/Apartment";
import ArchitectureIcon from "@mui/icons-material/Architecture";
import BatteryChargingFullIcon from "@mui/icons-material/BatteryChargingFull";
import CarRepairIcon from "@mui/icons-material/CarRepair";
import CarpenterIcon from "@mui/icons-material/Carpenter";
import ChairIcon from "@mui/icons-material/Chair";
import CheckroomIcon from "@mui/icons-material/Checkroom";
import CleaningServicesIcon from "@mui/icons-material/CleaningServices";
import ComputerIcon from "@mui/icons-material/Computer";
import ConstructionIcon from "@mui/icons-material/Construction";
import ContentCutIcon from "@mui/icons-material/ContentCut";
import DiamondIcon from "@mui/icons-material/Diamond";
import DoorFrontIcon from "@mui/icons-material/DoorFront";
import EditRoadIcon from "@mui/icons-material/EditRoad";
import ElectricalServicesIcon from "@mui/icons-material/ElectricalServices";
import EngineeringIcon from "@mui/icons-material/Engineering";
import FenceIcon from "@mui/icons-material/Fence";
import FireExtinguisherIcon from "@mui/icons-material/FireExtinguisher";
import FormatPaintIcon from "@mui/icons-material/FormatPaint";
import FoundationIcon from "@mui/icons-material/Foundation";
import GasMeterIcon from "@mui/icons-material/GasMeter";
import GridOnIcon from "@mui/icons-material/GridOn";
import HandymanIcon from "@mui/icons-material/Handyman";
import KeyIcon from "@mui/icons-material/Key";
import LayersIcon from "@mui/icons-material/Layers";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import PlumbingIcon from "@mui/icons-material/Plumbing";
import PoolIcon from "@mui/icons-material/Pool";
import TextureIcon from "@mui/icons-material/Texture";
import ThermostatIcon from "@mui/icons-material/Thermostat";
import TireRepairIcon from "@mui/icons-material/TireRepair";
import WallpaperIcon from "@mui/icons-material/Wallpaper";
import WaterDamageIcon from "@mui/icons-material/WaterDamage";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import WindowIcon from "@mui/icons-material/Window";

// Hər ixtisasın öz ikonu; siyahıda olmayan ad üçün ümumi "usta" ikonu
const ICONS = {
  "Alçıpan ustası": LayersIcon,
  "Avtomobil elektrik ustası": BatteryChargingFullIcon,
  "Avtomobil təmiri ustası": CarRepairIcon,
  "Bərbər": ContentCutIcon,
  "Çilingər": KeyIcon,
  "Dülgər": CarpenterIcon,
  "Elektrikçi": ElectricalServicesIcon,
  "Fasad ustası": ApartmentIcon,
  "Fayans ustası": GridOnIcon,
  "Hovuz ustası": PoolIcon,
  "İsitmə və soyutma ustası": ThermostatIcon,
  "İşıqlandırma ustası": LightbulbIcon,
  "İT mütəxəssisi": ComputerIcon,
  "Kafel ustası": GridOnIcon,
  "Kanalizasiya ustası": WaterDamageIcon,
  "Kombi ustası": WhatshotIcon,
  "Kondisioner ustası": AcUnitIcon,
  "Laminat ustası": LayersIcon,
  "Loyiha ustası": ArchitectureIcon,
  "Malyar (Rəngsaz)": FormatPaintIcon,
  "Mebel ustası": ChairIcon,
  "Metal konstruksiya ustası": FenceIcon,
  "Metlax ustası": GridOnIcon,
  "Mühəndis": EngineeringIcon,
  "Musiqi alətləri təmiri ustası": MusicNoteIcon,
  "Oboy ustası": WallpaperIcon,
  "Parket ustası": LayersIcon,
  "Pəncərə ustası": WindowIcon,
  "Pol ustası": LayersIcon,
  "Qapı ustası": DoorFrontIcon,
  "Qaz ustası": GasMeterIcon,
  "Santexnik": PlumbingIcon,
  "Şüşə ustası": WindowIcon,
  "Tavan ustası": LayersIcon,
  "Təmizlik ustası": CleaningServicesIcon,
  "Tikinti ustası": FoundationIcon,
  "Toxuculuq ustası": CheckroomIcon,
  "Təmir-tikinti ustası": ConstructionIcon,
  "Usta-memar": ArchitectureIcon,
  "Vitraj ustası": WindowIcon,
  "Vulkanizasiya ustası": TireRepairIcon,
  "Xalça ustası": TextureIcon,
  "Yanğın təhlükəsizliyi ustası": FireExtinguisherIcon,
  "Yüksəkmərtəbəli bina ustası": ApartmentIcon,
  "Zinət əşyaları ustası": DiamondIcon,
  "Zolaq çəkmə ustası": EditRoadIcon,
};

export default function CategoryIcon({ category = "", ...props }) {
  const Icon = ICONS[category] || HandymanIcon;
  return <Icon {...props} />;
}
