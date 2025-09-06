import { getStatusColor, getStatusText } from "../../utilti/state";

export function statusComponent({status}:{status:string}) {
  const statusStyle = getStatusColor(status);
  return (
    <div className="absolute top-3 right-3">
      <div
        className={`${statusStyle.bg} ${statusStyle.border} border backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center space-x-2`}
      >
        <div
          className={`w-2 h-2 rounded-full ${statusStyle.dot} animate-pulse`}
        ></div>
        <span className={`${statusStyle.text} text-xs font-semibold`}>
          {getStatusText(status)}
        </span>
      </div>
    </div>
  );
}
