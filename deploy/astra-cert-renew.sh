#!/bin/sh
set -eu
case " ${RENEWED_DOMAINS:-} " in
  *" astra.cryvx.ru "*) /usr/sbin/nginx -t && /bin/systemctl reload nginx ;;
esac
