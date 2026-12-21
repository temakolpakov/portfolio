import type { ComponentProps, MouseEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { softNavigate } from "../navigation/softNavigate";

type SoftLinkProps = ComponentProps<typeof Link>;

export function SoftLink({ to, onClick, target, ...rest }: SoftLinkProps) {
  const navigate = useNavigate();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    const plain =
      event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
    if (event.defaultPrevented || !plain || (target && target !== "_self")) {
      return;
    }
    event.preventDefault();
    softNavigate(navigate, to);
  };

  return <Link to={to} target={target} onClick={handleClick} {...rest} />;
}
