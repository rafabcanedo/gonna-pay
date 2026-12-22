package auth

import (
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/rafabcanedo/gonna-pay/gonna-pay-backend/internal/configuration/rest_errors"
)

func Middleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		var tokenStr string
		if header := c.GetHeader("Authorization"); strings.HasPrefix(header, "Bearer ") {
			tokenStr = strings.TrimPrefix(header, "Bearer ")
		} else if cookie, err := c.Cookie("access_token"); err == nil {
			tokenStr = cookie
		} else {
			restErr := rest_errors.NewUnauthorizedRequestError("missing access token")
			c.JSON(restErr.Code, restErr)
			c.Abort()
			return
		}

		claims, err := ParseAccessToken(tokenStr)
		if err != nil {
			restErr := rest_errors.NewUnauthorizedRequestError("invalid or expired token")
			c.JSON(restErr.Code, restErr)
			c.Abort()
			return
		}

		c.Set("userID", claims.Subject)
		c.Set("userName", claims.Name)
		c.Next()
	}
}
